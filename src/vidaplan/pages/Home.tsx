// Porta de entrada do Vida Plan: cria a conta do visitante e entra, sem
// pedir nada.
//
// NÃO usa `signInAnonymously`: o provider anônimo está desligado neste
// projeto Supabase (devolve `anonymous_provider_disabled`), e era isso que
// deixava a tela presa em "preparando". Aqui a conta é criada de verdade,
// com e-mail gerado e senha aleatória — o cadastro confirma na hora e a
// sessão já vem pronta na resposta.
//
// O acesso de assessor deixou de ser autosserviço público: quando o
// cliente contratar a consultoria, o time libera o acessor pelo painel
// administrativo do Workspace.
import { useEffect, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import logoBranca from "@/assets/logo-branca.png";
import { VIDAPLAN } from "../lib/brand";

/** Onde guardamos o acesso do visitante, para ele voltar na mesma conta. */
const CHAVE_VISITANTE = "vidaplan:visitante";

type Acesso = { email: string; senha: string };

/** Id aleatório sem depender de lib: 24 caracteres de entropia real. */
const aleatorio = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

function lerAcesso(): Acesso | null {
  try {
    const cru = localStorage.getItem(CHAVE_VISITANTE);
    if (!cru) return null;
    const dados = JSON.parse(cru) as Acesso;
    return dados?.email && dados?.senha ? dados : null;
  } catch {
    return null;
  }
}

const Home = () => {
  const { user, loading } = useAuth();
  const [erro, setErro] = useState<string | null>(null);
  const [progresso, setProgresso] = useState(0);
  const jaComecou = useRef(false);

  useEffect(() => {
    if (loading || user || jaComecou.current) return;
    jaComecou.current = true;

    // A barra anda junto com as etapas reais, não com um cronômetro:
    // cada passo concluído empurra o número.
    let vivo = true;
    const avancar = (n: number) => vivo && setProgresso((p) => Math.max(p, n));

    (async () => {
      avancar(15);

      const salvo = lerAcesso();

      // Já esteve aqui: entra na mesma conta e mantém o plano dele.
      if (salvo) {
        avancar(45);
        const { error } = await supabase.auth.signInWithPassword({
          email: salvo.email,
          password: salvo.senha,
        });
        if (!error) {
          avancar(100);
          return;
        }
        // Conta some ou senha muda: cai no caminho de criar outra.
        localStorage.removeItem(CHAVE_VISITANTE);
      }

      avancar(55);
      const acesso: Acesso = {
        email: `visitante.${aleatorio()}@novareapp.com.br`,
        senha: `Vp-${aleatorio()}`,
      };

      const { data, error } = await supabase.auth.signUp({
        email: acesso.email,
        password: acesso.senha,
        options: { data: { full_name: "Visitante" } },
      });

      if (error || !data.session) {
        if (!vivo) return;
        setErro(
          "Não consegui abrir o Vida Plan agora. Se você já tem conta, entre pelo link abaixo.",
        );
        return;
      }

      // Só guarda depois de a sessão existir: credencial salva de uma
      // conta que falhou trancaria a pessoa fora na próxima visita.
      try {
        localStorage.setItem(CHAVE_VISITANTE, JSON.stringify(acesso));
      } catch {
        /* navegador sem storage: a sessão desta visita continua valendo */
      }
      avancar(100);
    })();

    return () => {
      vivo = false;
    };
  }, [loading, user]);

  if (loading) return null;
  if (user) return <Navigate to="/vidaplan/app" replace />;

  return (
    <div className="min-h-screen bg-[#16314f] text-white flex flex-col items-center justify-center px-6 text-center">
      <img src={logoBranca} alt="Novare" className="h-8 w-auto mb-4" />
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E29578] mb-2">
        {VIDAPLAN.method}
      </p>
      <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight max-w-md">
        {erro ? "Vida Plan" : "Abrindo o seu Vida Plan"}
      </h1>

      {erro ? (
        <>
          <p className="text-white/60 mt-3 max-w-sm text-sm">{erro}</p>
          <a
            href="/vidaplan/login"
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-[#E29578] px-5 py-3 text-sm font-bold text-[#16314f] hover:bg-[#eaa98e] transition-colors"
          >
            Entrar
          </a>
        </>
      ) : (
        <div className="mt-6 w-56">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#E29578] transition-all duration-500 ease-out"
              style={{ width: `${progresso}%` }}
            />
          </div>
          <p className="mt-2 text-xs tabular-nums text-white/50">{progresso}%</p>
        </div>
      )}

      <p className="text-white/30 text-xs mt-10">
        Já tem conta com e-mail?{" "}
        <a href="/vidaplan/login" className="font-semibold text-white/60 hover:text-white">
          Entrar
        </a>
      </p>
    </div>
  );
};

export default Home;
