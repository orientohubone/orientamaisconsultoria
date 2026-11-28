import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Lock } from "lucide-react";
import logoUrl from "@/assets/logo orientamais.png";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar — Orientamais CRM" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate({ to: "/crm" });
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/crm" });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setLoading(true);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setErr(error.message);
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/crm` },
      });
      if (error) setErr(error.message);
      else setMsg("Conta criada! Verifique seu e-mail para confirmar e depois faça login.");
    }
    setLoading(false);
  }

  function switchMode(next: "signin" | "signup") {
    setMode(next);
    setErr(null);
    setMsg(null);
  }

  return (
    <div className="theme-landing min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="border-b border-border bg-background/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3">
          <Link to="/" className="inline-flex items-center rounded-full bg-accent px-4 py-2">
            <img src={logoUrl} alt="Orientamais" className="h-6 w-auto" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold hover:bg-secondary transition shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" /> Voltar para o site
          </Link>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex items-center justify-center px-4 md:px-6 py-8 md:py-20">
        <div className="w-full max-w-5xl grid md:grid-cols-5 gap-4">
          {/* VISUAL SUPPORT CARD */}
          <div className="relative overflow-hidden md:col-span-2 rounded-2xl md:rounded-3xl bg-accent text-accent-foreground p-6 md:p-10 flex flex-col justify-between min-h-[240px] md:min-h-[320px]">
            <img
              src="/pessoalaptop.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-accent/85 via-accent/70 to-accent/90" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold bg-primary text-primary-foreground">
                <Lock className="h-3.5 w-3.5" /> Área restrita
              </span>
              <h2 className="mt-6 text-3xl font-light leading-tight">
                Painel <span className="font-extrabold">Orientamais</span> para a sua equipe.
              </h2>
              <p className="mt-4 text-sm text-accent-foreground/85">
                Acompanhe leads, agendas e entregas comerciais em um só lugar, com clareza e método.
              </p>
            </div>

            <ul className="relative z-10 mt-6 md:mt-10 space-y-2.5 md:space-y-3">
              {[
                "Gestão de leads e fluxo comercial",
                "Agenda de orientações e sprint",
                "Acesso exclusivo para consultores",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FORM CARD */}
          <div className="md:col-span-3 rounded-2xl md:rounded-3xl bg-secondary border border-border p-6 md:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-light tracking-tight">
                  {mode === "signin" ? (
                    <>
                      Entrar no <span className="font-extrabold">painel</span>
                    </>
                  ) : (
                    <>
                      Criar <span className="font-extrabold">conta</span>
                    </>
                  )}
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Acesso restrito à equipe Orientamais.
                </p>
              </div>

              <div className="inline-flex rounded-full bg-card border border-border p-1">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    mode === "signin"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Entrar
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    mode === "signup"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Criar conta
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="login-email" className="text-xs font-semibold text-muted-foreground">
                  E-mail
                </label>
                <input
                  id="login-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  placeholder="voce@orientamais.com.br"
                  className="mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="text-xs font-semibold text-muted-foreground">
                  Senha
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    required
                    type={showPassword ? "text" : "password"}
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    placeholder="Mínimo de 6 caracteres"
                    className="w-full rounded-xl bg-input border border-border px-4 py-3 pr-11 text-sm focus:border-foreground focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {err && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
                  {err}
                </div>
              )}

              {msg && (
                <div className="rounded-xl border border-border bg-card px-4 py-3 text-xs text-foreground">
                  {msg}
                </div>
              )}

              <button
                disabled={loading}
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold py-3.5 hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? (
                  "Aguarde..."
                ) : (
                  <>
                    {mode === "signin" ? "Entrar no painel" : "Criar conta"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              {mode === "signin" ? "Ainda não tem acesso? " : "Já possui uma conta? "}
              <button
                type="button"
                onClick={() => switchMode(mode === "signin" ? "signup" : "signin")}
                className="font-semibold text-foreground underline underline-offset-4 hover:opacity-80 transition"
              >
                {mode === "signin" ? "Criar conta" : "Fazer login"}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
