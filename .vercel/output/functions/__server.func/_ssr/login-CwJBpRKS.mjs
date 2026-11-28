import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-qqx8ggFp.mjs";
import { l as logoUrl } from "./logo orientamais-BvCW8YDi.mjs";
import { A as ArrowLeft, L as Lock, C as CircleCheck, E as EyeOff, a as Eye, b as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/@supabase/functions-js.mjs";
function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = reactExports.useState("signin");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [msg, setMsg] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate({
        to: "/crm"
      });
    });
    supabase.auth.getSession().then(({
      data
    }) => {
      if (data.session) navigate({
        to: "/crm"
      });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);
  async function handleSubmit(e) {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setLoading(true);
    if (mode === "signin") {
      const {
        error
      } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) setErr(error.message);
    } else {
      const {
        error
      } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/crm`
        }
      });
      if (error) setErr(error.message);
      else setMsg("Conta criada! Verifique seu e-mail para confirmar e depois faça login.");
    }
    setLoading(false);
  }
  function switchMode(next) {
    setMode(next);
    setErr(null);
    setMsg(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-landing min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-border bg-background/80 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "inline-flex items-center rounded-full bg-accent px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoUrl, alt: "Orientamais", className: "h-6 w-auto" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold hover:bg-secondary transition shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5 md:h-4 md:w-4" }),
        " Voltar para o site"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-center justify-center px-4 md:px-6 py-8 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-5xl grid md:grid-cols-5 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden md:col-span-2 rounded-2xl md:rounded-3xl bg-accent text-accent-foreground p-6 md:p-10 flex flex-col justify-between min-h-[240px] md:min-h-[320px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/pessoalaptop.jpg", alt: "", "aria-hidden": "true", className: "absolute inset-0 h-full w-full object-cover object-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none bg-gradient-to-b from-accent/85 via-accent/70 to-accent/90" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold bg-primary text-primary-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5" }),
            " Área restrita"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-6 text-3xl font-light leading-tight", children: [
            "Painel ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold", children: "Orientamais" }),
            " para a sua equipe."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-accent-foreground/85", children: "Acompanhe leads, agendas e entregas comerciais em um só lugar, com clareza e método." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "relative z-10 mt-6 md:mt-10 space-y-2.5 md:space-y-3", children: ["Gestão de leads e fluxo comercial", "Agenda de orientações e sprint", "Acesso exclusivo para consultores"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-primary mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
        ] }, item)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 rounded-2xl md:rounded-3xl bg-secondary border border-border p-6 md:p-10 flex flex-col justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-light tracking-tight", children: mode === "signin" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Entrar no ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold", children: "painel" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Criar ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-extrabold", children: "conta" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-muted-foreground", children: "Acesso restrito à equipe Orientamais." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex rounded-full bg-card border border-border p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => switchMode("signin"), className: `rounded-full px-4 py-1.5 text-xs font-semibold transition ${mode === "signin" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`, children: "Entrar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => switchMode("signup"), className: `rounded-full px-4 py-1.5 text-xs font-semibold transition ${mode === "signup" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`, children: "Criar conta" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "mt-8 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "login-email", className: "text-xs font-semibold text-muted-foreground", children: "E-mail" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "login-email", required: true, type: "email", value: email, onChange: (e) => setEmail(e.target.value), spellCheck: false, autoCapitalize: "off", autoCorrect: "off", placeholder: "voce@orientamais.com.br", className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "login-password", className: "text-xs font-semibold text-muted-foreground", children: "Senha" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "login-password", required: true, type: showPassword ? "text" : "password", minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), spellCheck: false, autoCapitalize: "off", autoCorrect: "off", placeholder: "Mínimo de 6 caracteres", className: "w-full rounded-xl bg-input border border-border px-4 py-3 pr-11 text-sm focus:border-foreground focus:outline-none transition" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPassword((v) => !v), "aria-label": showPassword ? "Ocultar senha" : "Mostrar senha", className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition", children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) })
            ] })
          ] }),
          err && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive", children: err }),
          msg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card px-4 py-3 text-xs text-foreground", children: msg }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: loading, type: "submit", className: "w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold py-3.5 hover:opacity-90 transition disabled:opacity-60", children: loading ? "Aguarde..." : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            mode === "signin" ? "Entrar no painel" : "Criar conta",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-center text-xs text-muted-foreground", children: [
          mode === "signin" ? "Ainda não tem acesso? " : "Já possui uma conta? ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => switchMode(mode === "signin" ? "signup" : "signin"), className: "font-semibold text-foreground underline underline-offset-4 hover:opacity-80 transition", children: mode === "signin" ? "Criar conta" : "Fazer login" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  LoginPage as component
};
