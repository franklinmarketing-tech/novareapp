import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CurrencyInput } from "@/components/ui/currency-input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "sonner";
import {
  Save, Loader2, Check, ChevronDown, ChevronRight,
  Clock, Target, TrendingUp, TrendingDown, Minus, History,
  Wallet, Receipt, CreditCard, Building2, Shield, Trash2,
  CheckCircle2, CalendarDays, RefreshCw, Plus, Pencil,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ItemEditDialog, type ItemKind } from "./ItemEditDialog";
import { GoalEditDialog } from "./GoalEditDialog";
import { MetaEditDialog } from "./MetaEditDialog";

const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const formatDate = (d?: string | null) => {
  if (!d) return null;
  return new Date(d + "T00:00:00").toLocaleDateString("pt-BR");
};

const formatDateTime = (d: string) =>
  new Date(d).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

type SourceTable = "income" | "expenses" | "debts" | "assets" | "insurance" | "goals";

const SECTION_CONFIG: Record<SourceTable, { label: string; icon: LucideIcon; color: string }> = {
  income:    { label: "Rendas",     icon: Wallet,    color: "bg-success/10 text-success" },
  expenses:  { label: "Despesas",   icon: Receipt,   color: "bg-destructive/10 text-destructive" },
  debts:     { label: "Dívidas",    icon: CreditCard, color: "bg-warning/10 text-warning" },
  assets:    { label: "Patrimônio", icon: Building2, color: "bg-primary/10 text-primary" },
  insurance: { label: "Seguros",    icon: Shield,    color: "bg-accent/10 text-accent" },
  goals:     { label: "Objetivos",  icon: Target,    color: "bg-success/10 text-success" },
};

// Goals come directly from the goals table — not via parecer_metas
const SECTION_ORDER: SourceTable[] = ["income", "expenses", "debts", "assets", "insurance"];

function inferDirection(sourceTable: string): { label: string; icon: LucideIcon; cls: string } {
  switch (sourceTable) {
    case "debts":    return { label: "Quitar",  icon: Trash2,      cls: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" };
    case "expenses": return { label: "Reduzir", icon: TrendingDown, cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" };
    case "income":   return { label: "Crescer", icon: TrendingUp,   cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" };
    default:         return { label: "Crescer", icon: TrendingUp,   cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" };
  }
}

function progressColor(pct: number) {
  if (pct >= 100) return "text-emerald-600";
  if (pct >= 60)  return "text-blue-600";
  if (pct >= 30)  return "text-amber-600";
  return "text-rose-600";
}

function progressBarColor(pct: number) {
  if (pct >= 100) return "bg-emerald-500";
  if (pct >= 60)  return "bg-blue-500";
  if (pct >= 30)  return "bg-amber-500";
  return "bg-rose-500";
}

function TrendIcon({ current, prev }: { current?: number | null; prev?: number | null }) {
  if (current == null || prev == null) return null;
  if (current > prev) return <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />;
  if (current < prev) return <TrendingDown className="w-3.5 h-3.5 text-rose-500" />;
  return <Minus className="w-3.5 h-3.5 text-muted-foreground" />;
}

interface MetaEntry {
  id: string;                    // meta_id quando existe; senão "synthetic-<source_table>-<source_id>"
  source_table: string;
  source_id: string;
  source_label: string;
  meta_text?: string;
  meta_valor?: number;
  prazo?: string;
  current_value?: number | null; // valor cadastrado no onboarding (renda, despesa, dívida etc.)
  is_synthetic?: boolean;        // true quando não há meta cadastrada
}

interface AcompEntry {
  id: string;
  meta_id: string | null;
  source_id: string;
  source_table?: string;
  valor_atual?: number;
  valor_meta?: number | null;
  prazo?: string | null;
  estado_atual?: string;
  progresso_pct?: number;
  snapshotted_at: string;
  is_closing_snapshot: boolean;
}

interface GoalItem {
  id: string;
  description: string;
  target_amount?: number | null;
  deadline?: string | null;
  priority?: string | null;
  category?: string | null;
  amount_applied?: number | null;
}

function sectionBorderColor(sourceTable: string): string {
  switch (sourceTable) {
    case "income":   return "border-l-emerald-400";
    case "expenses": return "border-l-amber-400";
    case "debts":    return "border-l-rose-500";
    case "assets":   return "border-l-novare-blue-bright";
    case "insurance":return "border-l-purple-400";
    default:         return "border-l-border";
  }
}

// ── Motor de cálculo de meta (direcional) ──
// Reduzir (expenses/debts): meta é baixar o valor. Crescer (income/assets/insurance): subir.
const isReduceTable = (t?: string) => t === "expenses" || t === "debts";

interface MetaCalc {
  progressoReal: number;    // % exibida — atravessa o zero: <0 recuo, 0..100, >100 superou
  progresso: number;        // 0..100 (barra + persistência, compatível com outros módulos)
  desvio: number;           // atual - alvo (assinado)
  metaAtingida: boolean;    // ÚNICA condição pra banner/arquivar
  realizada: number;        // redução/aumento já conseguido
  necessaria: number;       // redução/aumento necessário
  faltam: number;           // quanto falta até o alvo (>= 0)
  superouValor: number;     // quanto passou do alvo no bom sentido
  aumentouCadastro: number; // reduzir: quanto piorou vs cadastrado
  desvioRuim: boolean;      // true = pintar de vermelho
  isReducing: boolean;
}

// Cor da % pela faixa: recuo (vermelho) · a caminho (âmbar) · atingiu/superou (verde)
const pctScaleText = (real: number) => real < 0 ? "text-rose-600" : real >= 100 ? "text-emerald-600" : "text-amber-600";
const pctScaleBar = (real: number) => real < 0 ? "bg-rose-500" : real >= 100 ? "bg-emerald-500" : "bg-amber-500";

function computeMeta(
  inicial: number | null | undefined,
  alvo: number | null | undefined,
  atual: number | null | undefined,
  isReducing: boolean,
): MetaCalc | null {
  if (alvo == null || atual == null) return null;
  const tgt = Number(alvo), cur = Number(atual);
  if (isNaN(tgt) || isNaN(cur)) return null;
  const temInicial = inicial != null && !isNaN(Number(inicial));
  const ini = temInicial ? Number(inicial) : (isReducing ? Math.max(cur, tgt) : Math.min(cur, tgt));
  const realizada = isReducing ? ini - cur : cur - ini;
  const necessaria = isReducing ? ini - tgt : tgt - ini;
  const metaAtingida = isReducing ? cur <= tgt : cur >= tgt;
  const rawPct = necessaria !== 0 ? (realizada / necessaria) * 100 : (metaAtingida ? 100 : 0);
  const progressoReal = Math.round(rawPct);                    // pode ser < 0 (recuo) ou > 100 (superou)
  const progresso = Math.max(0, Math.min(100, progressoReal)); // barra + persistência
  const desvio = cur - tgt;
  const faltam = Math.max(0, isReducing ? cur - tgt : tgt - cur);
  const superouValor = isReducing ? Math.max(0, tgt - cur) : Math.max(0, cur - tgt);
  const aumentouCadastro = isReducing && temInicial && cur > ini ? cur - ini : 0;
  const desvioRuim = isReducing ? desvio > 0 : desvio < 0;
  return { progressoReal, progresso, desvio, metaAtingida, realizada, necessaria, faltam, superouValor, aumentouCadastro, desvioRuim, isReducing };
}

// Frase de status pra leitura profissional imediata (bateu ou não, e por quanto).
function statusLine(mc: MetaCalc, alvo: number, atual: number): string {
  const base = `Meta de ${formatBRL(alvo)} · ${mc.isReducing ? "Gastou" : "Está em"} ${formatBRL(atual)} → `;
  if (mc.metaAtingida) {
    if (mc.desvio === 0) return base + "na meta ✓";
    return base + `${formatBRL(Math.abs(mc.desvio))} ${mc.isReducing ? "abaixo" : "acima"} da projeção ✓`;
  }
  if (mc.progresso > 0) {
    return base + `faltam ${formatBRL(mc.faltam)} para a meta (já ${mc.isReducing ? "reduziu" : "cresceu"} ${formatBRL(mc.realizada)} de ${formatBRL(mc.necessaria)} necessários)`;
  }
  return base + `${formatBRL(mc.faltam)} ${mc.isReducing ? "acima" : "abaixo"} da projeção`;
}

// ── MetaAcompRow: income, expenses, debts, assets, insurance ──
function MetaAcompRow({
  meta,
  latestEntry,
  history,
  onSave,
  saving,
  onConfirm,
  confirming,
  onDeleteEntry,
  onEditItem,
  onDeleteItem,
  onEditMeta,
  onCreateMeta,
  onDeleteMeta,
  canManage = true,
}: {
  meta: MetaEntry;
  latestEntry?: AcompEntry;
  history: AcompEntry[];
  onSave: (metaId: string, estadoAtual: string, valorAtual: string, editEntryId?: string) => void;
  saving: boolean;
  onConfirm: (metaId: string) => void;
  confirming: boolean;
  onDeleteEntry: (entryId: string) => void;
  onEditItem: (meta: MetaEntry) => void;
  onDeleteItem: (meta: MetaEntry) => void;
  onEditMeta: (meta: MetaEntry) => void;
  onCreateMeta: (meta: MetaEntry) => void;
  onDeleteMeta: (meta: MetaEntry) => void;
  /** false = modo cliente (esconde botões de incluir/editar/excluir item e meta) */
  canManage?: boolean;
}) {
  const [estado, setEstado] = useState(latestEntry?.estado_atual || "");
  const [valor, setValor] = useState(
    latestEntry?.valor_atual != null ? String(latestEntry.valor_atual) : "",
  );
  const [saved, setSaved] = useState(false);
  const [histOpen, setHistOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  // Sync inputs com o último registro quando ele muda externamente
  // (ex.: depois de salvar/refetch)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // (intencional — só atualiza quando o id do último entry muda)
  // 

  const valorNum = parseFloat(valor) || 0;
  const isReducing = isReduceTable(meta.source_table);
  const alvoNum = meta.meta_valor ?? latestEntry?.valor_meta ?? null;
  // usa o valor sendo digitado; se vazio, o último registrado
  const atualUsado = valor.trim() !== "" ? valorNum : (latestEntry?.valor_atual ?? null);
  // recalcula sempre a partir de cadastrado/alvo/atual — não confia no % persistido antigo
  const metaCalc = computeMeta(meta.current_value, alvoNum, atualUsado, isReducing);
  const pct = metaCalc ? metaCalc.progressoReal : null; // % com sinal (pode ser negativa ou > 100)
  const pctColorCls = metaCalc ? pctScaleText(metaCalc.progressoReal) : "text-muted-foreground";

  const prevEntry = history[1];
  const prevPct = prevEntry
    ? computeMeta(meta.current_value, meta.meta_valor ?? prevEntry.valor_meta, prevEntry.valor_atual, isReducing)?.progressoReal ?? null
    : null;
  const dir = inferDirection(meta.source_table);
  const DirIcon = dir.icon;

  const handleSave = () => {
    if (!estado.trim() && !valor.trim()) return;
    // Em modo edição passa o id do entry para fazer UPDATE no lugar de criar novo
    onSave(meta.id, estado.trim(), valor.trim(), editMode ? latestEntry?.id : undefined);
    lastSyncedRef.current = `${estado.trim()}||${valor.trim()}`;
    setSaved(true);
    setEditMode(false);
    setTimeout(() => setSaved(false), 2000);
  };

  // ── Auto-save com debounce ──
  // Salva automaticamente após o usuário parar de digitar por 1.5s.
  // Se houver um entry registrado hoje, faz UPDATE; senão cria um INSERT.
  // Após o primeiro INSERT, o refetch traz o novo latestEntry e os próximos
  // auto-saves passam a fazer UPDATE neste mesmo entry (sem duplicar histórico).
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSyncedRef = useRef<string>(`${latestEntry?.estado_atual || ""}||${latestEntry?.valor_atual != null ? String(latestEntry.valor_atual) : ""}`);
  const [autoStatus, setAutoStatus] = useState<"idle" | "pending" | "saved">("idle");

  const isSameDay = (iso?: string) => {
    if (!iso) return false;
    const d = new Date(iso);
    const today = new Date();
    return (
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate()
    );
  };

  useEffect(() => {
    if (meta.is_synthetic) return; // sem campo de registro nesse modo
    const trimEstado = estado.trim();
    const trimValor = valor.trim();
    if (!trimEstado && !trimValor) return;

    const key = `${trimEstado}||${trimValor}`;
    if (key === lastSyncedRef.current) return;

    setAutoStatus("pending");
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    autoTimerRef.current = setTimeout(() => {
      // Update no entry de hoje se houver; senão INSERT (e depois refetch
      // alimenta o latestEntry com o id criado para próximos updates).
      const targetId = editMode
        ? latestEntry?.id
        : (isSameDay(latestEntry?.snapshotted_at) ? latestEntry?.id : undefined);
      onSave(meta.id, trimEstado, trimValor, targetId);
      lastSyncedRef.current = key;
      setAutoStatus("saved");
      setTimeout(() => setAutoStatus("idle"), 2500);
    }, 1500);

    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, [estado, valor, editMode, latestEntry?.id, latestEntry?.snapshotted_at, meta.id, meta.is_synthetic, onSave]);

  return (
    <div className={cn(
      "rounded-xl border-2 border-border/70 border-l-[6px] overflow-hidden bg-card",
      "shadow-[0_4px_14px_-4px_hsl(var(--foreground)/0.12),0_2px_4px_-2px_hsl(var(--foreground)/0.08)]",
      "hover:shadow-[0_10px_28px_-8px_hsl(var(--foreground)/0.18),0_4px_8px_-4px_hsl(var(--foreground)/0.10)]",
      "hover:-translate-y-0.5 transition-all duration-200",
      sectionBorderColor(meta.source_table),
    )}>

      {/* ── Header: nome + direção + progresso + ações ── */}
      <div className="flex items-center gap-3 px-4 py-3 bg-novare-blue-light/30 dark:bg-novare-blue/10 border-b border-border/40">
        <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
          <p className="text-sm font-bold text-novare-blue dark:text-novare-blue-bright leading-tight">{meta.source_label}</p>
          <span className={cn("inline-flex items-center gap-1 text-[0.6rem] font-semibold rounded-full px-2 py-0.5 shrink-0", dir.cls)}>
            <DirIcon className="w-2.5 h-2.5" />
            {dir.label}
          </span>
        </div>
        {canManage && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onEditItem(meta)}
              title="Editar item"
              className="p-1.5 rounded-md text-muted-foreground hover:text-novare-blue hover:bg-novare-blue/10 transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteItem(meta)}
              title="Excluir item"
              className="p-1.5 rounded-md text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {pct != null && metaCalc && (
          <div className="flex items-center gap-2 shrink-0">
            <span className={cn("text-[0.62rem] font-bold rounded-full px-2 py-0.5 tabular-nums whitespace-nowrap",
              metaCalc.desvioRuim
                ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400")}>
              {metaCalc.desvio === 0
                ? "R$ 0,00 · na meta"
                : `${metaCalc.desvio > 0 ? "+" : "−"}${formatBRL(Math.abs(metaCalc.desvio))}`}
            </span>
            <TrendIcon current={pct} prev={prevPct} />
            <span className={cn("text-2xl sm:text-3xl font-black tabular-nums leading-none tracking-tight", pctColorCls)}>{pct}%</span>
          </div>
        )}
      </div>

      {/* ── Barra full-width: preenche pela magnitude; recuo aparece em vermelho ── */}
      {pct != null && metaCalc && (
        <div className="h-[4px] bg-muted">
          <div
            className={cn("h-full transition-all duration-500", pctScaleBar(metaCalc.progressoReal))}
            style={{ width: `${Math.min(Math.abs(metaCalc.progressoReal), 100)}%` }}
          />
        </div>
      )}

      {/* ── Linha de status direcional (bateu / falta / estourou) ── */}
      {metaCalc && alvoNum != null && atualUsado != null && (() => {
        const tone = metaCalc.metaAtingida
          ? { bg: "bg-emerald-50/70 dark:bg-emerald-950/30", border: "border-emerald-300/50", text: "text-emerald-800 dark:text-emerald-300" }
          : metaCalc.progressoReal < 0
            ? { bg: "bg-rose-50/70 dark:bg-rose-950/30", border: "border-rose-300/50", text: "text-rose-800 dark:text-rose-300" }
            : { bg: "bg-amber-50/70 dark:bg-amber-950/30", border: "border-amber-300/50", text: "text-amber-800 dark:text-amber-300" };
        return (
          <div className={cn("px-4 py-2 border-b text-xs space-y-1", tone.bg, tone.border, tone.text)}>
            <div className="flex items-start gap-1.5 font-medium leading-snug">
              <span className="text-[10px] uppercase tracking-wider opacity-75 shrink-0 mt-0.5">Status</span>
              <span className="tabular-nums">{statusLine(metaCalc, Number(alvoNum), Number(atualUsado))}</span>
            </div>
            {metaCalc.metaAtingida && metaCalc.superouValor > 0 && (
              <p className="text-[11px] font-semibold opacity-90">Superou a meta em {formatBRL(metaCalc.superouValor)} 🎉</p>
            )}
            {metaCalc.aumentouCadastro > 0 && meta.current_value != null && (
              <p className="text-[11px] font-bold text-rose-700 dark:text-rose-400">
                ▲ {metaCalc.isReducing ? "Aumentou" : "Caiu"} {formatBRL(metaCalc.aumentouCadastro)} desde o cadastro ({formatBRL(meta.current_value)})
              </p>
            )}
          </div>
        );
      })()}

      {/* ── Corpo: Plano | Atualizar  (ou só Atualizar quando não há meta) ── */}
      <div className={cn(
        "grid divide-x divide-border/40",
        meta.is_synthetic ? "grid-cols-1" : "grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
      )}>

        {/* LEFT — Plano de Ação (só quando há meta cadastrada) */}
        {!meta.is_synthetic && (
          <div className="px-4 py-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-novare-terracotta">Plano de Ação</p>
              {canManage && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEditMeta(meta)}
                    title="Editar meta"
                    className="p-1 rounded text-muted-foreground hover:text-novare-terracotta hover:bg-novare-terracotta/10 transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMeta(meta)}
                    title="Excluir meta"
                    className="p-1 rounded text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            {meta.meta_text ? (
              <div className="rounded-lg bg-novare-terracotta-light dark:bg-novare-terracotta/10 border border-novare-terracotta/20 px-2.5 py-2">
                <div className="flex items-start gap-1.5">
                  <Target className="w-3 h-3 mt-0.5 shrink-0 text-novare-terracotta" />
                  <p className="text-xs text-foreground/80 leading-snug">{meta.meta_text}</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground/60 italic">Sem descrição.</p>
            )}

            <div className="flex flex-col gap-1.5">
              {meta.current_value != null && meta.current_value > 0 && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Wallet className="w-3 h-3 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground">Cadastrado:</span>
                  <span className="font-semibold tabular-nums text-foreground/80">{formatBRL(meta.current_value)}</span>
                </div>
              )}
              {meta.meta_valor && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Target className="w-3 h-3 text-novare-blue-bright shrink-0" />
                  <span className="text-muted-foreground">Alvo:</span>
                  <span className="font-semibold tabular-nums text-novare-blue dark:text-novare-blue-bright">{formatBRL(meta.meta_valor)}</span>
                </div>
              )}
              {meta.prazo && (
                <div className="flex items-center gap-1.5 text-xs">
                  <Clock className="w-3 h-3 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground">Prazo:</span>
                  <span className="font-medium text-foreground/70">{formatDate(meta.prazo)}</span>
                </div>
              )}
              {latestEntry && (
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60 mt-0.5">
                  <Clock className="w-2.5 h-2.5 shrink-0" />
                  últ: {formatDateTime(latestEntry.snapshotted_at)}
                </div>
              )}
            </div>
          </div>
        )}

        {/* RIGHT — Atualizar (apenas para itens com meta definida) */}
        {meta.is_synthetic ? (
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Valor cadastrado</p>
              <span className="text-lg font-bold tabular-nums text-foreground">
                {meta.current_value != null && meta.current_value > 0 ? formatBRL(meta.current_value) : "—"}
              </span>
            </div>
            {canManage && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onCreateMeta(meta)}
                className="h-8 gap-1.5 text-xs border-novare-terracotta/40 text-novare-terracotta hover:bg-novare-terracotta hover:text-white"
              >
                <Target className="w-3.5 h-3.5" />
                Definir meta
              </Button>
            )}
          </div>
        ) : (
          <div className="px-4 py-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-novare-blue dark:text-novare-blue-bright">
                {editMode ? "Editar último registro" : "Registrar estado atual"}
              </p>
              {latestEntry && !editMode && (
                <button
                  type="button"
                  onClick={() => {
                    setEditMode(true);
                    setEstado(latestEntry.estado_atual || "");
                    setValor(latestEntry.valor_atual != null ? String(latestEntry.valor_atual) : "");
                  }}
                  className="text-[10px] font-semibold text-novare-blue hover:text-novare-terracotta uppercase tracking-wider"
                >
                  Editar
                </button>
              )}
              {editMode && (
                <button
                  type="button"
                  onClick={() => {
                    setEditMode(false);
                    setEstado(latestEntry?.estado_atual || "");
                    setValor(latestEntry?.valor_atual != null ? String(latestEntry.valor_atual) : "");
                  }}
                  className="text-[10px] font-semibold text-muted-foreground hover:text-foreground uppercase tracking-wider"
                >
                  Cancelar
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <CurrencyInput
                value={valor}
                onChange={(v) => setValor(v)}
                placeholder="Valor atual..."
                className="h-9 text-sm flex-1 bg-background border-border/60 focus:border-novare-blue-bright/50"
              />
              <Button
                size="sm"
                variant={saved ? "secondary" : "default"}
                onClick={handleSave}
                disabled={(!estado.trim() && !valor.trim()) || saving}
                title={(!estado.trim() && !valor.trim()) ? "Preencha o valor ou o estado atual para salvar" : (editMode ? "Salvar alterações" : "Salvar registro")}
                className={cn("h-9 w-9 p-0 shrink-0", !saved && "bg-novare-terracotta hover:bg-novare-terracotta/90 text-white border-0")}
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
              </Button>
            </div>

            <Textarea
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              placeholder="Como está agora? Descreva brevemente..."
              className="text-sm min-h-[52px] resize-none py-2 bg-background border-border/60"
              rows={2}
            />
            {/* Indicador de auto-save */}
            <div className="flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground min-h-[14px]">
              {autoStatus === "pending" && (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Salvando automaticamente...</span>
                </>
              )}
              {autoStatus === "saved" && (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-600">Salvo automaticamente</span>
                </>
              )}
              {autoStatus === "idle" && (estado.trim() || valor.trim()) && (
                <span className="opacity-60">Salva sozinho enquanto você digita</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Meta atingida ── (só quando realmente bateu a direção certa) */}
      {metaCalc?.metaAtingida && (
        <div className="mx-4 mb-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-300/40 p-3 space-y-2">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" /> Meta atingida!
          </p>
          <p className="text-xs text-emerald-600/80 dark:text-emerald-500/70">
            Confirme para arquivar. O item volta ao Plano de Ação pronto para um novo objetivo.
          </p>
          <Button
            onClick={() => onConfirm(meta.id)}
            disabled={confirming}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs"
          >
            {confirming
              ? <><Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />Arquivando...</>
              : <><CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />Confirmar e arquivar meta</>
            }
          </Button>
        </div>
      )}

      {/* ── Histórico ── */}
      {history.length > 0 && (
        <div className="border-t border-border/30 px-4 py-2">
          <Collapsible open={histOpen} onOpenChange={setHistOpen}>
            <CollapsibleTrigger className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <History className="w-3 h-3" />
              {history.length} registro{history.length > 1 ? "s" : ""} anterior{history.length > 1 ? "es" : ""}
              {histOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-2 ml-1 border-l-2 border-border/40 pl-3 space-y-2">
                {history.map((entry) => (
                  <div key={entry.id} className="group text-xs text-muted-foreground space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-foreground/70">{formatDateTime(entry.snapshotted_at)}</span>
                      {entry.is_closing_snapshot && (
                        <Badge variant="outline" className="text-[10px] py-0 h-4">fechamento</Badge>
                      )}
                      {(() => {
                        const emc = computeMeta(meta.current_value, meta.meta_valor ?? entry.valor_meta, entry.valor_atual, isReducing);
                        if (!emc) return entry.progresso_pct != null ? (
                          <span className="font-semibold text-muted-foreground">{entry.progresso_pct}%</span>
                        ) : null;
                        return (
                          <>
                            <span className={cn("font-semibold", pctScaleText(emc.progressoReal))}>
                              {emc.progressoReal}%
                            </span>
                            {emc.desvio !== 0 && (
                              <span className={cn("tabular-nums font-medium", emc.desvioRuim ? "text-rose-600" : "text-emerald-600")}>
                                {emc.desvio > 0 ? "+" : "−"}{formatBRL(Math.abs(emc.desvio))}
                              </span>
                            )}
                          </>
                        );
                      })()}
                      {entry.valor_atual != null && (
                        <span className="tabular-nums">{formatBRL(Number(entry.valor_atual))}</span>
                      )}
                      {!entry.is_closing_snapshot && (
                        <button
                          onClick={() => {
                            if (confirm("Excluir este registro de acompanhamento?")) onDeleteEntry(entry.id);
                          }}
                          className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-rose-500 hover:text-rose-700 p-0.5 rounded hover:bg-rose-500/10"
                          title="Excluir registro"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    {entry.estado_atual && (
                      <p className="text-muted-foreground/80 line-clamp-2">{entry.estado_atual}</p>
                    )}
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      )}
    </div>
  );
}

// ── GoalDirectRow: objectives linked directly to the goals table ──
function GoalDirectRow({
  goal,
  onSave,
  saving,
  onConfirm,
  confirming,
  onEdit,
  onDelete,
  canManage = true,
}: {
  goal: GoalItem;
  onSave: (goalId: string, amount: number) => void;
  saving: boolean;
  onConfirm: (goalId: string, amount: number) => void;
  confirming: boolean;
  onEdit: (goal: GoalItem) => void;
  onDelete: (goal: GoalItem) => void;
  /** false = modo cliente (esconde editar/excluir) */
  canManage?: boolean;
}) {
  const [valor, setValor] = useState(
    goal.amount_applied != null && goal.amount_applied > 0 ? String(goal.amount_applied) : "",
  );
  const [saved, setSaved] = useState(false);

  const applied = parseFloat(valor) || 0;
  const target  = goal.target_amount || 0;
  const pct     = target > 0 ? Math.min(Math.round((applied / target) * 100), 100) : null;

  const handleSave = () => {
    const num = parseFloat(valor);
    if (!valor.trim() || isNaN(num)) return;
    onSave(goal.id, num);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const PRIORITY_LABEL: Record<string, string> = { alta: "Alta", media: "Média", baixa: "Baixa" };

  return (
    <div className="py-4 border-b border-border/30 last:border-0 space-y-3">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 items-start">

        {/* ── ESQUERDA: info do objetivo ── */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-2">
            <p className="text-sm font-semibold leading-tight flex-1">{goal.description}</p>
            {canManage && (
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onEdit(goal)}
                  title="Editar objetivo"
                  className="p-1 rounded text-muted-foreground hover:text-novare-blue hover:bg-novare-blue/10 transition-colors"
                >
                  <Pencil className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(goal)}
                  title="Excluir objetivo"
                  className="p-1 rounded text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {target > 0 && (
              <span className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                Meta: <span className="font-medium tabular-nums text-foreground/70">{formatBRL(target)}</span>
              </span>
            )}
            {goal.deadline && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Prazo: <span className="font-medium text-foreground/70">{formatDate(goal.deadline)}</span>
              </span>
            )}
            {goal.priority && (
              <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                {PRIORITY_LABEL[goal.priority] || goal.priority}
              </Badge>
            )}
          </div>
        </div>

        {/* ── DIREITA: investimento + progresso ── */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <CurrencyInput
                value={valor}
                onChange={(v) => setValor(v)}
                placeholder="Investimento aplicado..."
                className="h-8 text-sm"
              />
            </div>
            <Button
              size="sm"
              variant={saved ? "secondary" : "default"}
              onClick={handleSave}
              disabled={!valor.trim() || saving}
              className="h-8 w-9 p-0 shrink-0"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            </Button>
          </div>

          {target > 0 && (
            <div className="rounded-xl border border-border/50 bg-muted/20 px-3 py-2.5 space-y-2">
              <div className="flex items-end justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="text-[0.6875rem] text-muted-foreground">Progresso da meta</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {formatBRL(applied)} <span className="mx-0.5 opacity-40">/</span> {formatBRL(target)}
                  </p>
                </div>
                <span className={cn("text-2xl font-bold tabular-nums leading-none", pct != null ? progressColor(pct) : "text-muted-foreground")}>
                  {pct != null ? `${pct}%` : "—"}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-500", pct != null ? progressBarColor(pct) : "bg-muted-foreground/30")}
                  style={{ width: pct != null ? `${pct}%` : "0%" }}
                />
              </div>
            </div>
          )}

          {pct != null && pct >= 100 && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-300/40 p-3 space-y-2">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> Meta atingida!
              </p>
              <p className="text-xs text-emerald-600/80 dark:text-emerald-500/70">
                Confirme para arquivar. O objetivo aparece como concluído no painel de Objetivos.
              </p>
              <Button
                onClick={() => onConfirm(goal.id, applied)}
                disabled={confirming}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs"
              >
                {confirming
                  ? <><Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />Arquivando...</>
                  : <><CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />Confirmar e arquivar meta</>
                }
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * mode:
 *  - "admin" (default): consultor com pleno poder — incluir/editar/excluir itens, metas e objetivos.
 *  - "client": cliente final — só edita valor_atual + estado_atual nas metas existentes.
 *    Esconde botões de adicionar/editar/excluir item/meta/objetivo e o cabeçalho de revalidar.
 */
export function AcompanhamentoMetas({
  clientId,
  mode = "admin",
  selectedMonth = null,
}: {
  clientId: string;
  mode?: "admin" | "client";
  /** Mês ativo para filtrar items (YYYY-MM-01). Quando null, mostra todos. */
  selectedMonth?: string | null;
}) {
  const isClient = mode === "client";
  const queryClient = useQueryClient();
  const [savingId, setSavingId]                 = useState<string | null>(null);
  const [savingGoalId, setSavingGoalId]         = useState<string | null>(null);
  const [confirmingGoalId, setConfirmingGoalId] = useState<string | null>(null);
  const [confirmingMetaId, setConfirmingMetaId] = useState<string | null>(null);
  const [revalidating, setRevalidating] = useState(false);

  // ── Dialogs (incluir/editar) ──
  const [itemDialog, setItemDialog] = useState<{ open: boolean; kind: ItemKind; item?: any }>({ open: false, kind: "income" });
  const [goalDialog, setGoalDialog] = useState<{ open: boolean; goal?: GoalItem | null }>({ open: false, goal: null });
  const [metaDialog, setMetaDialog] = useState<{ open: boolean; meta?: any; source?: any }>({ open: false });

  // Tabela do Supabase por seção (igual a SourceTable, mas tipado p/ uso em delete)
  const tableForSection = (s: string) => s as "income" | "expenses" | "debts" | "assets" | "insurance";

  const openAddItem = (kind: ItemKind) => setItemDialog({ open: true, kind, item: null });
  const openEditItem = async (meta: MetaEntry) => {
    // Busca o item completo da tabela de origem (para preencher o form em edição)
    const table = tableForSection(meta.source_table);
    const { data } = await supabase.from(table).select("*").eq("id", meta.source_id).maybeSingle();
    if (!data) {
      toast.error("Item não encontrado");
      return;
    }
    setItemDialog({ open: true, kind: table as ItemKind, item: data });
  };
  const handleDeleteItem = async (meta: MetaEntry) => {
    if (!confirm(`Excluir "${meta.source_label}"? Essa ação remove o item permanentemente.`)) return;
    const table = tableForSection(meta.source_table);
    const { error } = await supabase.from(table).delete().eq("id", meta.source_id);
    if (error) {
      toast.error("Erro ao excluir: " + error.message);
      return;
    }
    // Remove também a meta vinculada (se houver), por consistência
    if (!meta.is_synthetic) {
      await supabase.from("parecer_metas").delete().eq("id", meta.id);
    }
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["onboarding_full", clientId] }),
      queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId] }),
      queryClient.invalidateQueries({ queryKey: ["acompanhamento_entradas", clientId] }),
    ]);
    toast.success("Item excluído");
  };

  const openCreateMeta = (meta: MetaEntry) => setMetaDialog({
    open: true,
    meta: null,
    source: {
      source_table: meta.source_table,
      source_id: meta.source_id,
      source_label: meta.source_label,
      current_value: meta.current_value,
    },
  });
  const openEditMeta = (meta: MetaEntry) => setMetaDialog({ open: true, meta, source: null });
  const handleDeleteMeta = async (meta: MetaEntry) => {
    if (meta.is_synthetic) return;
    if (!confirm("Excluir a meta deste item? O item continua, apenas a meta será removida.")) return;
    const { error } = await supabase.from("parecer_metas").delete().eq("id", meta.id);
    if (error) {
      toast.error("Erro ao excluir meta: " + error.message);
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId] });
    toast.success("Meta excluída");
  };

  const openAddGoal = () => setGoalDialog({ open: true, goal: null });
  const openEditGoal = (g: GoalItem) => setGoalDialog({ open: true, goal: g });
  const handleDeleteGoal = async (g: GoalItem) => {
    if (!confirm(`Excluir o objetivo "${g.description}"?`)) return;
    const { error } = await supabase.from("goals").delete().eq("id", g.id);
    if (error) {
      toast.error("Erro ao excluir: " + error.message);
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["goals", clientId] });
    toast.success("Objetivo excluído");
  };

  const handleRevalidate = async () => {
    setRevalidating(true);
    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["onboarding_full", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["acompanhamento_entradas", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["active_goals", clientId], refetchType: "all" }),
      ]);
      const { data } = await supabase
        .from("parecer_metas")
        .select("source_table, meta_text")
        .eq("client_id", clientId)
        .is("completed_at", null);
      const rows = (data || []) as Array<{ source_table: string; meta_text: string | null }>;
      const withMeta = rows.filter((r) => r.source_table !== "goals" && r.meta_text && r.meta_text.trim().length > 0).length;
      const total = rows.filter((r) => r.source_table !== "goals").length;
      toast.success("Metas revalidadas", {
        description: `${withMeta} de ${total} itens com parecer_metas cadastrado.`,
      });
    } catch (err: any) {
      toast.error("Erro ao revalidar: " + (err?.message || "tente novamente"));
    } finally {
      setRevalidating(false);
    }
  };


  const { data: metasRaw = [] } = useQuery({
    queryKey: ["parecer_metas", clientId],
    queryFn: async () => {
      const { data } = await supabase
        .from("parecer_metas")
        .select("*")
        .eq("client_id", clientId)
        .is("completed_at", null)
        .order("source_table");
      return (data || []) as MetaEntry[];
    },
    enabled: !!clientId,
  });

  // ── Onboarding raw items (todas as fontes, mesmo sem meta) ──
  const { data: onboarding } = useQuery({
    queryKey: ["onboarding_full", clientId, selectedMonth],
    queryFn: async () => {
      // Quando há mês selecionado, filtra itens por month_ref daquele mês
      const filterMonth = (q: any) => selectedMonth ? q.eq("month_ref", selectedMonth) : q;
      const [income, expenses, debts, assets, insurance] = await Promise.all([
        filterMonth(supabase.from("income").select("id, description, amount, frequency").eq("client_id", clientId)),
        filterMonth(supabase.from("expenses").select("id, category, description, amount, is_fixed").eq("client_id", clientId)),
        filterMonth(supabase.from("debts").select("id, type, creditor, total_amount, monthly_payment").eq("client_id", clientId)),
        filterMonth(supabase.from("assets").select("id, type, description, estimated_value").eq("client_id", clientId)),
        filterMonth(supabase.from("insurance").select("id, type, provider, monthly_premium, coverage_amount").eq("client_id", clientId)),
      ]);
      return {
        income:    (income.data    || []).map((r: any) => ({ id: r.id, label: r.description || "Renda", value: Number(r.amount || 0) })),
        expenses:  (expenses.data  || []).map((r: any) => ({ id: r.id, label: r.description || r.category || "Despesa", value: Number(r.amount || 0) })),
        debts:     (debts.data     || []).map((r: any) => ({ id: r.id, label: [r.type, r.creditor].filter(Boolean).join(" — ") || "Dívida", value: Number(r.total_amount || 0) })),
        assets:    (assets.data    || []).map((r: any) => ({ id: r.id, label: r.description || r.type || "Patrimônio", value: Number(r.estimated_value || 0) })),
        insurance: (insurance.data || []).map((r: any) => ({ id: r.id, label: [r.type, r.provider].filter(Boolean).join(" — ") || "Seguro", value: Number(r.monthly_premium || 0) })),
      } as Record<SourceTable, Array<{ id: string; label: string; value: number }>>;
    },
    enabled: !!clientId,
  });

  // Mescla: para cada item do onboarding, usa a meta existente OU cria um item sintético
  const metas: MetaEntry[] = (() => {
    if (!onboarding) return metasRaw.map((m) => ({ ...m }));
    const out: MetaEntry[] = [];
    SECTION_ORDER.forEach((section) => {
      const items = onboarding[section] || [];
      items.forEach((it) => {
        const existing = metasRaw.find((m) => m.source_table === section && m.source_id === it.id);
        if (existing) {
          out.push({ ...existing, source_label: existing.source_label || it.label, current_value: it.value });
        } else {
          out.push({
            id: `synthetic-${section}-${it.id}`,
            source_table: section,
            source_id: it.id,
            source_label: it.label,
            current_value: it.value,
            is_synthetic: true,
          });
        }
      });
    });
    // mantém metas órfãs (de itens já removidos) por segurança
    metasRaw.forEach((m) => {
      if (!out.some((o) => o.source_table === m.source_table && o.source_id === m.source_id)) {
        out.push(m);
      }
    });
    return out;
  })();

  const { data: entradas = [] } = useQuery({
    queryKey: ["acompanhamento_entradas", clientId],
    queryFn: async () => {
      const { data } = await supabase
        .from("acompanhamento_entradas")
        .select("*")
        .eq("client_id", clientId)
        .order("snapshotted_at", { ascending: false });
      return (data || []) as AcompEntry[];
    },
    enabled: !!clientId,
  });

  const { data: activeGoals = [] } = useQuery({
    queryKey: ["goals", clientId],
    queryFn: async () => {
      const { data } = await supabase
        .from("goals")
        .select("*")
        .eq("client_id", clientId)
        .is("completed_at", null)
        .order("created_at");
      return (data || []) as GoalItem[];
    },
    enabled: !!clientId,
  });

  const saveEntrada = useMutation({
    mutationFn: async ({
      meta,
      estadoAtual,
      valorAtualStr,
      editEntryId,
    }: {
      meta: MetaEntry;
      estadoAtual: string;
      valorAtualStr: string;
      editEntryId?: string;
    }) => {
      const valorAtual = valorAtualStr ? parseFloat(valorAtualStr) : null;
      // progresso direcional (reduzir vs crescer), sempre 0–100 — nunca a razão bruta
      const mc = computeMeta(meta.current_value, meta.meta_valor ?? null, valorAtual, isReduceTable(meta.source_table));
      const progressoPct = mc ? mc.progresso : null;

      if (editEntryId) {
        const { error } = await supabase
          .from("acompanhamento_entradas")
          .update({
            valor_atual: valorAtual,
            estado_atual: estadoAtual || null,
            progresso_pct: progressoPct,
            snapshotted_at: new Date().toISOString(),
          })
          .eq("id", editEntryId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("acompanhamento_entradas").insert({
          client_id: clientId,
          meta_id: meta.is_synthetic ? null : meta.id,
          source_table: meta.source_table,
          source_id: meta.source_id,
          source_label: meta.source_label,
          valor_meta: meta.meta_valor ?? null,
          prazo: meta.prazo ?? null,
          valor_atual: valorAtual,
          estado_atual: estadoAtual || null,
          progresso_pct: progressoPct,
          is_closing_snapshot: false,
          snapshotted_at: new Date().toISOString(),
        });
        if (error) throw error;
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["acompanhamento_entradas", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["goals", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["daily_progress_snapshots", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["client", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["client_financials", clientId], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: ["monthly_closings", clientId], refetchType: "all" }),
        queryClient.refetchQueries({ queryKey: ["acompanhamento_entradas", clientId], type: "all" }),
      ]);
      toast.success("Lançamento salvo", { description: "Dados atualizados em tempo real para o cliente." });
    },
    onError: (err: any) => toast.error("Erro ao salvar: " + (err?.message || "tente novamente")),
  });

  const handleSave = async (metaId: string, estadoAtual: string, valorAtualStr: string, editEntryId?: string) => {
    const meta = metas.find((m) => m.id === metaId);
    if (!meta) return;
    setSavingId(metaId);
    // Reset completed_at if new progress drops below 100% (apenas para metas reais)
    if (!meta.is_synthetic && meta.meta_valor && valorAtualStr) {
      const newPct = Math.round((parseFloat(valorAtualStr) / meta.meta_valor) * 100);
      if (newPct < 100) {
        await supabase.from("parecer_metas").update({ completed_at: null }).eq("id", metaId);
      }
    }
    saveEntrada.mutate(
      { meta, estadoAtual, valorAtualStr, editEntryId },
      { onSettled: () => setSavingId(null) },
    );
  };

  const handleConfirmMetaDone = async (metaId: string) => {
    setConfirmingMetaId(metaId);
    try {
      const completedAt = new Date().toISOString();
      const { error } = await supabase
        .from("parecer_metas")
        .update({ completed_at: completedAt })
        .eq("id", metaId);
      if (error) throw error;
      queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId] });
      toast.success("Meta concluída!", {
        description: "Ficará registrada no fechamento do mês como conquista.",
        action: {
          label: "Desfazer",
          onClick: async () => {
            await supabase.from("parecer_metas").update({ completed_at: null }).eq("id", metaId);
            queryClient.invalidateQueries({ queryKey: ["parecer_metas", clientId] });
            toast.success("Meta reativada");
          },
        },
        duration: 6000,
      });
    } catch (err: any) {
      toast.error("Erro ao arquivar: " + (err?.message || "tente novamente"));
    } finally {
      setConfirmingMetaId(null);
    }
  };

  const handleDeleteEntry = async (entryId: string) => {
    const { error } = await supabase.from("acompanhamento_entradas").delete().eq("id", entryId);
    if (error) {
      toast.error("Erro ao excluir: " + error.message);
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["acompanhamento_entradas", clientId], refetchType: "all" });
    toast.success("Registro excluído");
  };

  const handleSaveGoalInvestment = async (goalId: string, amount: number) => {
    setSavingGoalId(goalId);
    const { error } = await supabase.from("goals").update({ amount_applied: amount }).eq("id", goalId);
    setSavingGoalId(null);
    if (error) {
      toast.error("Erro ao salvar: " + error.message);
    } else {
      queryClient.invalidateQueries({ queryKey: ["goals", clientId] });
      toast.success("Investimento registrado");
    }
  };

  const handleConfirmGoalDone = async (goalId: string, amount: number) => {
    setConfirmingGoalId(goalId);
    try {
      const { error } = await supabase
        .from("goals")
        .update({ completed_at: new Date().toISOString(), amount_applied: amount })
        .eq("id", goalId);
      if (error) throw error;
      queryClient.invalidateQueries({ queryKey: ["goals", clientId] });
      toast.success("Objetivo concluído!", {
        description: "Marcado como conquista no painel de Objetivos.",
        action: {
          label: "Desfazer",
          onClick: async () => {
            await supabase.from("goals").update({ completed_at: null }).eq("id", goalId);
            queryClient.invalidateQueries({ queryKey: ["goals", clientId] });
            toast.success("Objetivo reativado");
          },
        },
        duration: 6000,
      });
    } catch (err: any) {
      toast.error("Erro ao arquivar: " + (err?.message || "tente novamente"));
    } finally {
      setConfirmingGoalId(null);
    }
  };

  // Only non-goal sections sourced from parecer_metas
  const bySection = SECTION_ORDER.reduce(
    (acc, section) => {
      acc[section] = metas.filter((m) => m.source_table === section);
      return acc;
    },
    {} as Record<string, MetaEntry[]>,
  );

  const totalMetas             = metas.filter((m) => m.source_table !== "goals").length;
  const totalComAcomp          = new Set(entradas.map((e) => e.meta_id)).size;
  const goalsWithInvestment    = activeGoals.filter((g) => g.amount_applied && g.amount_applied > 0).length;
  const hasContent             = totalMetas > 0 || activeGoals.length > 0;
  const lastSyncDate           = entradas[0]?.snapshotted_at
    ? new Date(entradas[0].snapshotted_at).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    : null;

  if (!hasContent) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-sm">Nenhuma meta ou objetivo encontrado.</p>
        <p className="text-xs mt-1">Configure o Plano de Ação e adicione Objetivos primeiro.</p>
      </div>
    );
  }

  // Label do mês ativo: usa o mês selecionado (Onboarding) se houver, senão mês atual
  const activeMonthLabel = (() => {
    const names = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
    if (selectedMonth) {
      const [y, m] = selectedMonth.split("-").map(Number);
      return `${names[m - 1]} de ${y}`;
    }
    const d = new Date();
    return `${names[d.getMonth()]} de ${d.getFullYear()}`;
  })();
  const isCurrentMonth = (() => {
    if (!selectedMonth) return true;
    const d = new Date();
    const current = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
    return selectedMonth === current;
  })();

  return (
    <div className="space-y-6">
      {/* Cabeçalho do mês ativo */}
      <div className="flex items-center justify-between gap-3 flex-wrap rounded-2xl border border-novare-blue/20 bg-gradient-to-r from-novare-blue/10 via-novare-blue-light/30 to-transparent px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-novare-blue text-white flex items-center justify-center shrink-0 shadow-sm">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-novare-blue/70 dark:text-novare-blue-bright/80">
              {isCurrentMonth ? "Mês corrente" : "Mês ativo"}
            </p>
            <p className="text-base font-bold text-novare-blue dark:text-novare-blue-bright leading-tight truncate">{activeMonthLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {lastSyncDate && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/20 text-[11px] font-semibold">
              <Clock className="h-3 w-3" />
              Sincronizado em {lastSyncDate}
            </span>
          )}
          {!isClient && (
            <>
              <button
                type="button"
                onClick={handleRevalidate}
                disabled={revalidating}
                title="Recarrega os dados do Plano de Ação e mostra quantos itens já têm meta cadastrada (parecer_metas)."
                aria-label="Revalidar metas: recarrega e confirma quais itens têm parecer_metas cadastrados"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-novare-blue text-white text-[11px] font-semibold shadow-sm hover:bg-novare-blue/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                <RefreshCw className={cn("h-3.5 w-3.5", revalidating && "animate-spin")} />
                {revalidating ? "Revalidando..." : "Revalidar metas"}
              </button>
              <span className="text-[11px] text-muted-foreground italic basis-full sm:basis-auto">
                Recarrega o Plano de Ação e confirma quantos itens já têm meta cadastrada.
              </span>
            </>
          )}
        </div>
      </div>

      {/* Resumo */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          {totalMetas > 0 && (
            <span>{totalComAcomp} de {totalMetas} itens com acompanhamento</span>
          )}
          {activeGoals.length > 0 && (
            <span>{goalsWithInvestment} de {activeGoals.length} objetivos com investimento</span>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
          <span className="font-medium text-foreground/60">Plano de Ação</span>
          <span>→</span>
          <span className="font-medium text-foreground/60">Estado atual</span>
        </div>
      </div>

      {/* Seções de metas do Plano de Ação */}
      {SECTION_ORDER.map((section) => {
        const items = bySection[section];
        if (!items || !items.length) return null;
        const cfg  = SECTION_CONFIG[section];
        const Icon = cfg.icon;
        // Match estendido: além de meta_id/source_id, casa também por source_label
        // (mesmo item após clone para outro mês — source_id muda, label preservado)
        const matchEntry = (e: AcompEntry, m: MetaEntry) => {
          if (!m.is_synthetic && e.meta_id === m.id) return true;
          if (m.is_synthetic && e.meta_id == null && e.source_table === m.source_table && e.source_id === m.source_id) return true;
          // Fallback por source_label — preserva histórico através dos clones
          if (e.source_table === m.source_table && (e as any).source_label === m.source_label) return true;
          return false;
        };
        const comAcomp = items.filter((m) => entradas.some((e) => matchEntry(e, m))).length;

        const sectionAccent: Record<string, string> = {
            income:    "hsl(142 65% 42%)",
            expenses:  "hsl(0 72% 55%)",
            debts:     "hsl(38 95% 48%)",
            assets:    "hsl(210 75% 62%)",
            insurance: "hsl(260 60% 58%)",
            goals:     "hsl(142 65% 42%)",
          };
          const accent = sectionAccent[section] ?? "hsl(var(--primary))";

        return (
          <div key={section}>
            <div className="flex items-center gap-2.5 mb-3">
              {/* Barra lateral colorida */}
              <div className="h-5 w-[3px] rounded-full shrink-0" style={{ background: accent }} />

              {/* Ícone */}
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
              >
                <Icon className="w-3 h-3" style={{ color: accent }} />
              </div>

              {/* Label uppercase */}
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/55">{cfg.label}</h3>

              {/* Contagem */}
              <span
                className="text-[10px] font-bold tabular-nums h-[18px] min-w-[18px] px-1.5 rounded-full flex items-center justify-center"
                style={{ background: `${accent}15`, color: accent, border: `1px solid ${accent}25` }}
              >
                {items.length}
              </span>

              {/* Badge "com entrada" */}
              {comAcomp > 0 && (
                <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" />
                  {comAcomp} com entrada
                </span>
              )}

              {/* Linha separadora */}
              <div className="flex-1 h-px bg-border/50" />

              {/* Botão + (adicionar item desta seção) — admin only */}
              {!isClient && (
                <button
                  type="button"
                  onClick={() => openAddItem(section as ItemKind)}
                  title={`Adicionar ${cfg.label.toLowerCase()}`}
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-novare-blue/30 text-novare-blue hover:bg-novare-blue hover:text-white transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  Adicionar
                </button>
              )}
            </div>

            <div className="space-y-3">
              {items.map((meta) => {
                const metaHistory = entradas
                  .filter((e) => !e.is_closing_snapshot && matchEntry(e, meta))
                  .slice(0, 10);
                return (
                  <MetaAcompRow
                    key={meta.id}
                    meta={meta}
                    latestEntry={metaHistory[0]}
                    history={metaHistory}
                    onSave={handleSave}
                    saving={savingId === meta.id}
                    onConfirm={handleConfirmMetaDone}
                    confirming={confirmingMetaId === meta.id}
                    onDeleteEntry={handleDeleteEntry}
                    onEditItem={openEditItem}
                    onDeleteItem={handleDeleteItem}
                    onEditMeta={openEditMeta}
                    onCreateMeta={openCreateMeta}
                    onDeleteMeta={handleDeleteMeta}
                    canManage={!isClient}
                  />
                );
              })}
            </div>

            <Separator className="mt-6" />
          </div>
        );
      })}

      {/* Objetivos — direto da tabela goals (vinculados ao painel de Objetivos do diagnóstico) */}
      {activeGoals.length > 0 && (
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="h-5 w-[3px] rounded-full shrink-0 bg-success" />
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
              style={{ background: "hsl(142 65% 42% / 0.12)", border: "1px solid hsl(142 65% 42% / 0.28)" }}
            >
              <Target className="w-3 h-3" style={{ color: "hsl(142 65% 42%)" }} />
            </div>
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-foreground/55">Objetivos</h3>
            <span
              className="text-[10px] font-bold tabular-nums h-[18px] min-w-[18px] px-1.5 rounded-full flex items-center justify-center"
              style={{ background: "hsl(142 65% 42% / 0.12)", color: "hsl(142 65% 42%)", border: "1px solid hsl(142 65% 42% / 0.22)" }}
            >
              {activeGoals.length}
            </span>
            {goalsWithInvestment > 0 && (
              <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3 h-3" />
                {goalsWithInvestment} em andamento
              </span>
            )}
            <div className="flex-1 h-px bg-border/50" />
            {!isClient && (
              <button
                type="button"
                onClick={openAddGoal}
                title="Adicionar objetivo"
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
              >
                <Plus className="w-3 h-3" />
                Novo objetivo
              </button>
            )}
          </div>

          <div className="space-y-3">
            {activeGoals.map((goal) => (
              <GoalDirectRow
                key={goal.id}
                goal={goal}
                onSave={handleSaveGoalInvestment}
                saving={savingGoalId === goal.id}
                onConfirm={handleConfirmGoalDone}
                confirming={confirmingGoalId === goal.id}
                onEdit={openEditGoal}
                onDelete={handleDeleteGoal}
                canManage={!isClient}
              />
            ))}
          </div>

          <Separator className="mt-6" />
        </div>
      )}

      {/* ── Dialogs de incluir/editar ── */}
      <ItemEditDialog
        kind={itemDialog.kind}
        clientId={clientId}
        open={itemDialog.open}
        onOpenChange={(o) => setItemDialog((s) => ({ ...s, open: o }))}
        item={itemDialog.item}
      />
      <GoalEditDialog
        clientId={clientId}
        open={goalDialog.open}
        onOpenChange={(o) => setGoalDialog((s) => ({ ...s, open: o }))}
        goal={goalDialog.goal}
      />
      <MetaEditDialog
        clientId={clientId}
        open={metaDialog.open}
        onOpenChange={(o) => setMetaDialog((s) => ({ ...s, open: o }))}
        meta={metaDialog.meta}
        source={metaDialog.source}
      />
    </div>
  );
}

// Usado pelo MonthlyClosings para criar snapshots de fechamento
export async function criarSnapshotFechamento(
  clientId: string,
  monthClosingId: string,
  metas: MetaEntry[],
  entradas: AcompEntry[],
) {
  if (!metas.length) return;

  const rows = metas.map((meta) => {
    const latest = entradas.find((e) => e.meta_id === meta.id && !e.is_closing_snapshot);
    return {
      client_id: clientId,
      meta_id: meta.id,
      source_table: meta.source_table,
      source_id: meta.source_id,
      source_label: meta.source_label,
      valor_meta: meta.meta_valor ?? null,
      prazo: meta.prazo ?? null,
      valor_atual: latest?.valor_atual ?? null,
      estado_atual: latest?.estado_atual ?? null,
      progresso_pct: latest?.progresso_pct ?? null,
      is_closing_snapshot: true,
      month_closing_id: monthClosingId,
      snapshotted_at: new Date().toISOString(),
    };
  });

  await supabase.from("acompanhamento_entradas").insert(rows);
}
