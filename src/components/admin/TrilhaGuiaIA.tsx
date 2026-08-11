import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Bot, Sparkles, X, ArrowRight } from "lucide-react";

// Guia da IA Novare para o consultor — dicas contextuais em cada etapa da trilha,
// do onboarding até o fechamento do mês. Deriva a etapa pela rota atual.
type Step = { titulo: string; intro: string; dicas: string[]; proximo: string };

const STEPS: Record<string, Step> = {
  onboarding: {
    titulo: "Etapa 1 · Onboarding",
    intro: "Vamos montar o retrato financeiro do cliente.",
    dicas: [
      "Preencha as 7 seções: identificação, renda, despesas, dívidas, patrimônio, seguros e objetivos.",
      "Confira o Mês ativo no topo — é nele que os dados entram.",
      "Se aparecer o aviso laranja de mês aberto, feche o mês anterior primeiro.",
    ],
    proximo: "Diagnóstico",
  },
  diagnostico: {
    titulo: "Etapa 2 · Diagnóstico",
    intro: "Agora leia o retrato: onde o cliente está.",
    dicas: [
      "Revise sobra mensal, endividamento e reserva de emergência.",
      "Esses números embasam o Plano de Ação — use-os na conversa.",
    ],
    proximo: "Plano de Ação",
  },
  parecer: {
    titulo: "Etapa 3 · Plano de Ação",
    intro: "Hora de recomendar e definir metas.",
    dicas: [
      "Monte as recomendações e as metas do cliente.",
      "Cada meta vira um item que o cliente acompanha mês a mês.",
      "Seja específico: valor, prazo e prioridade.",
    ],
    proximo: "Ver Ações",
  },
  "plano-acao": {
    titulo: "Etapa 4 · Ver Ações",
    intro: "Confira como o cliente enxerga o plano.",
    dicas: [
      "Veja o plano do ponto de vista do cliente, no app dele.",
      "Garanta que cada ação está clara antes de iniciar o acompanhamento.",
    ],
    proximo: "Lançamento do mês",
  },
  acompanhamento: {
    titulo: "Etapa 5 · Lançamento + Fechamento",
    intro: "O coração da trilha: registrar o mês e fechar.",
    dicas: [
      "Lance o progresso do mês: reduções de despesa/dívida, aumento de renda/patrimônio.",
      "No fim do mês, clique em 🔒 Fechar mês — isso congela os números e GERA o próximo mês automaticamente.",
      "Feche os meses EM ORDEM. Se pular, o mês seguinte não aparece e a trilha trava.",
    ],
    proximo: "Acompanhamento (evolução)",
  },
  evolucao: {
    titulo: "Etapa 6 · Acompanhamento",
    intro: "Veja a evolução real do cliente.",
    dicas: [
      "Acompanhe a evolução mês a mês (sobra, dívidas, patrimônio).",
      "Use nas reuniões pra mostrar o progresso conquistado.",
    ],
    proximo: "Relatório",
  },
  relatorio: {
    titulo: "Etapa 7 · Relatório",
    intro: "Feche o ciclo com um relatório de valor.",
    dicas: [
      "Gere o relatório consolidado pra apresentar ao cliente.",
      "Terminou o mês? Volte ao Lançamento e feche pra recomeçar a trilha.",
    ],
    proximo: "Próximo mês",
  },
};

const TrilhaGuiaIA = () => {
  const [open, setOpen] = useState(true);
  const loc = useLocation();
  const seg = loc.pathname.split("/").filter(Boolean).pop() || "";
  const step = STEPS[seg];
  if (!step) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {open && (
        <div className="mb-3 w-[320px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
          <div className="bg-novare-blue text-white p-3 flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <Bot className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-tight">IA Novare · Guia da trilha</p>
              <p className="text-[11px] text-white/70 truncate">{step.titulo}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fechar" className="text-white/70 hover:text-white shrink-0">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-3.5">
            <p className="text-[13px] text-muted-foreground mb-2.5">{step.intro}</p>
            <div className="space-y-2">
              {step.dicas.map((d, i) => (
                <div key={i} className="flex gap-2 text-[13px] text-foreground leading-snug">
                  <Sparkles className="h-3.5 w-3.5 text-novare-terracotta shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2.5 border-t border-border flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <ArrowRight className="h-3.5 w-3.5 text-novare-blue shrink-0" />
              Próximo passo: <b className="text-foreground">{step.proximo}</b>
            </div>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="IA Novare — dicas"
        className="h-14 w-14 rounded-full bg-novare-blue text-white shadow-xl flex items-center justify-center hover:bg-novare-blue/90 transition-colors relative ml-auto"
      >
        <Bot className="h-6 w-6" />
        {!open && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-novare-terracotta text-white text-[10px] font-bold flex items-center justify-center border-2 border-card">
            ?
          </span>
        )}
      </button>
    </div>
  );
};

export default TrilhaGuiaIA;
