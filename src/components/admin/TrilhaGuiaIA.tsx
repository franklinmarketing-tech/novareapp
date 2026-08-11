import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useSelectedMonth } from "@/contexts/ClientContext";
import { Bot, Sparkles, X, ArrowRight, AlertTriangle, CheckCircle2, Lock } from "lucide-react";

// Guia da IA Novare para o consultor — dicas por etapa + PENDÊNCIAS REAIS do cliente
// (mês vencido aberto, seções faltando, metas sem plano), com atalho pra resolver.

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const label = (ref: string) => { const [y, m] = ref.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };
const monthName = (ref: string) => MONTHS[Number(ref.split("-")[1]) - 1];
const currentRef = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`; };

type Step = { titulo: string; intro: string; dicas: string[]; proximo: string };
const STEPS: Record<string, Step> = {
  onboarding: { titulo: "Etapa 1 · Onboarding", intro: "Vamos montar o retrato financeiro do cliente.",
    dicas: ["Preencha as 7 seções: identificação, renda, despesas, dívidas, patrimônio, seguros e objetivos.", "Confira o Mês ativo no topo — é nele que os dados entram."], proximo: "Diagnóstico" },
  diagnostico: { titulo: "Etapa 2 · Diagnóstico", intro: "Agora leia o retrato: onde o cliente está.",
    dicas: ["Revise sobra mensal, endividamento e reserva de emergência.", "Esses números embasam o Plano de Ação."], proximo: "Plano de Ação" },
  parecer: { titulo: "Etapa 3 · Plano de Ação", intro: "Hora de recomendar e definir metas.",
    dicas: ["Monte as recomendações e as metas do cliente.", "Cada meta vira um item que o cliente acompanha mês a mês.", "Seja específico: valor, prazo e prioridade."], proximo: "Ver Ações" },
  "plano-acao": { titulo: "Etapa 4 · Ver Ações", intro: "Confira como o cliente enxerga o plano.",
    dicas: ["Veja o plano do ponto de vista do cliente, no app dele.", "Garanta que cada ação está clara antes do acompanhamento."], proximo: "Lançamento do mês" },
  acompanhamento: { titulo: "Etapa 5 · Lançamento + Fechamento", intro: "O coração da trilha: registrar o mês e fechar.",
    dicas: ["Lance o progresso: reduções de despesa/dívida, aumento de renda/patrimônio.", "No fim do mês, clique em 🔒 Fechar mês — congela os números e GERA o próximo mês automaticamente.", "Feche os meses EM ORDEM. Se pular, o mês seguinte não aparece e a trilha trava."], proximo: "Acompanhamento (evolução)" },
  evolucao: { titulo: "Etapa 6 · Acompanhamento", intro: "Veja a evolução real do cliente.",
    dicas: ["Acompanhe a evolução mês a mês (sobra, dívidas, patrimônio).", "Use nas reuniões pra mostrar o progresso conquistado."], proximo: "Relatório" },
  relatorio: { titulo: "Etapa 7 · Relatório", intro: "Feche o ciclo com um relatório de valor.",
    dicas: ["Gere o relatório consolidado pra apresentar ao cliente.", "Terminou o mês? Volte ao Lançamento e feche pra recomeçar a trilha."], proximo: "Próximo mês" },
};

type Alerta = { tone: "warn" | "info"; texto: string; cta?: { label: string; to: string } };

const TrilhaGuiaIA = ({ clientId }: { clientId: string | null }) => {
  const [open, setOpen] = useState(true);
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const loc = useLocation();
  const navigate = useNavigate();
  const { clientSlug } = useParams();
  const { selectedMonth } = useSelectedMonth();
  const seg = loc.pathname.split("/").filter(Boolean).pop() || "";
  const step = STEPS[seg];

  useEffect(() => {
    if (!clientId) { setAlertas([]); return; }
    let cancel = false;
    (async () => {
      try {
        type Tbl = "income" | "expenses" | "debts" | "assets" | "insurance" | "goals";
        const q = (t: Tbl) => supabase.from(t).select("month_ref").eq("client_id", clientId).not("month_ref", "is", null);
        const [inc, exp, debt, ast, ins, gls, clos, metas] = await Promise.all([
          q("income"), q("expenses"), q("debts"), q("assets"), q("insurance"), q("goals"),
          supabase.from("monthly_closings").select("month_ref, status").eq("client_id", clientId),
          supabase.from("parecer_metas").select("id").eq("client_id", clientId),
        ]);
        if (cancel) return;
        const cur = currentRef();
        const base = `/admin/cliente/${clientSlug}`;
        const monthsOf = (r: any) => (r.data || []).map((x: any) => String(x.month_ref).slice(0, 10));
        const all = new Set<string>([...monthsOf(inc), ...monthsOf(exp), ...monthsOf(debt), ...monthsOf(ast), ...monthsOf(ins), ...monthsOf(gls), cur]);
        const closedSet = new Set<string>();
        (clos.data || []).forEach((c: any) => {
          if (c.month_ref) { const ref = String(c.month_ref).slice(0, 10); all.add(ref); if (c.status !== "reaberto") closedSet.add(ref); }
        });
        const sorted = Array.from(all).sort();
        const pending = sorted.find((m) => m < cur && !closedSet.has(m)) || null;
        const active = selectedMonth || cur;
        const has = (r: any) => monthsOf(r).includes(active);
        const faltando: string[] = [];
        if (!has(inc)) faltando.push("Renda");
        if (!has(exp)) faltando.push("Despesas");
        if (!has(debt)) faltando.push("Dívidas");
        if (!has(ast)) faltando.push("Patrimônio");
        if (!has(ins)) faltando.push("Seguros");
        if (!has(gls)) faltando.push("Objetivos");
        const metasCount = (metas.data || []).length;

        const a: Alerta[] = [];
        if (pending) a.push({ tone: "warn", texto: `O mês ${label(pending)} está aberto — feche pra gerar o próximo e destravar a trilha.`, cta: { label: `Fechar ${monthName(pending)}`, to: `${base}/acompanhamento` } });
        if (seg === "onboarding" && faltando.length) a.push({ tone: "info", texto: `Faltam preencher em ${label(active)}: ${faltando.join(", ")}.` });
        if (metasCount === 0 && ["parecer", "plano-acao", "acompanhamento", "evolucao"].includes(seg)) a.push({ tone: "info", texto: "Nenhuma meta criada ainda — monte o Plano de Ação.", cta: { label: "Ir ao Plano de Ação", to: `${base}/parecer` } });
        setAlertas(a);
      } catch { if (!cancel) setAlertas([]); }
    })();
    return () => { cancel = true; };
  }, [clientId, seg, selectedMonth, clientSlug]);

  if (!step) return null;
  const pend = alertas.length;

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {open && (
        <div className="mb-3 w-[330px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
          <div className="bg-novare-blue text-white p-3 flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center shrink-0"><Bot className="h-5 w-5" /></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-tight">IA Novare · Guia da trilha</p>
              <p className="text-[11px] text-white/70 truncate">{step.titulo}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fechar" className="text-white/70 hover:text-white shrink-0"><X className="h-4 w-4" /></button>
          </div>

          <div className="p-3.5 max-h-[65vh] overflow-y-auto">
            {/* Pendências reais do cliente */}
            {pend > 0 ? (
              <div className="mb-3 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Precisa da sua atenção</p>
                {alertas.map((al, i) => (
                  <div key={i} className={`rounded-xl border p-2.5 ${al.tone === "warn" ? "border-amber-300 bg-amber-50 dark:bg-amber-950/30" : "border-blue-200 bg-blue-50 dark:bg-blue-950/30"}`}>
                    <div className="flex gap-2">
                      <AlertTriangle className={`h-4 w-4 shrink-0 mt-0.5 ${al.tone === "warn" ? "text-amber-600" : "text-blue-600"}`} />
                      <span className="text-[12.5px] leading-snug text-foreground">{al.texto}</span>
                    </div>
                    {al.cta && (
                      <button onClick={() => navigate(al.cta!.to)} className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-bold text-white bg-novare-blue hover:bg-novare-blue/90 rounded-lg px-2.5 py-1.5">
                        <Lock className="h-3.5 w-3.5" /> {al.cta.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 p-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="text-[12.5px] text-foreground">Tudo em dia nesta etapa. 👏</span>
              </div>
            )}

            <p className="text-[13px] text-muted-foreground mb-2">{step.intro}</p>
            <div className="space-y-2">
              {step.dicas.map((d, i) => (
                <div key={i} className="flex gap-2 text-[13px] text-foreground leading-snug">
                  <Sparkles className="h-3.5 w-3.5 text-novare-terracotta shrink-0 mt-0.5" /><span>{d}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2.5 border-t border-border flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <ArrowRight className="h-3.5 w-3.5 text-novare-blue shrink-0" /> Próximo passo: <b className="text-foreground">{step.proximo}</b>
            </div>
          </div>
        </div>
      )}

      <button onClick={() => setOpen((o) => !o)} aria-label="IA Novare — dicas"
        className="h-14 w-14 rounded-full bg-novare-blue text-white shadow-xl flex items-center justify-center hover:bg-novare-blue/90 transition-colors relative ml-auto">
        <Bot className="h-6 w-6" />
        {(!open && pend > 0) && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-card">{pend}</span>
        )}
        {(!open && pend === 0) && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-novare-terracotta text-white text-[10px] font-bold flex items-center justify-center border-2 border-card">?</span>
        )}
      </button>
    </div>
  );
};

export default TrilhaGuiaIA;
