import { o as __toESM } from "../_runtime.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-B1pZYDSU.mjs";
import { M as Eye, N as EyeOff, W as CircleCheck, nt as ArrowLeft, tt as ArrowRight, w as Lock } from "../_libs/lucide-react.mjs";
import { t as logo_orientamais_default } from "./logo orientamais-BoAgi4Aj.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-Daw55pCU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [msg, setMsg] = (0, import_react.useState)(null);
	const [err, setErr] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
			if (session) navigate({ to: "/crm" });
		});
		supabase.auth.getSession().then(({ data }) => {
			if (data.session) navigate({ to: "/crm" });
		});
		return () => subscription.unsubscribe();
	}, [navigate]);
	async function handleSubmit(e) {
		e.preventDefault();
		setErr(null);
		setMsg(null);
		setLoading(true);
		if (mode === "signin") {
			const { error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			if (error) setErr(error.message);
		} else {
			const { error } = await supabase.auth.signUp({
				email,
				password,
				options: { emailRedirectTo: `${window.location.origin}/crm` }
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-landing min-h-screen flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-border bg-background/80 backdrop-blur",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "inline-flex items-center rounded-full bg-accent px-4 py-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_orientamais_default,
						alt: "Orientamais",
						className: "h-6 w-auto"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold hover:bg-secondary transition shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5 md:h-4 md:w-4" }), " Voltar para o site"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex-1 flex items-center justify-center px-4 md:px-6 py-8 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-5xl grid md:grid-cols-5 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden md:col-span-2 rounded-2xl md:rounded-3xl bg-accent text-accent-foreground p-6 md:p-10 flex flex-col justify-between min-h-[240px] md:min-h-[320px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/pessoalaptop.jpg",
							alt: "",
							"aria-hidden": "true",
							className: "absolute inset-0 h-full w-full object-cover object-center"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 pointer-events-none bg-gradient-to-b from-accent/85 via-accent/70 to-accent/90" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold bg-primary text-primary-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), " Área restrita"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mt-6 text-3xl font-light leading-tight",
									children: [
										"Painel ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-extrabold",
											children: "Orientamais"
										}),
										" para a sua equipe."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm text-accent-foreground/85",
									children: "Acompanhe leads, agendas e entregas comerciais em um só lugar, com clareza e método."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "relative z-10 mt-6 md:mt-10 space-y-2.5 md:space-y-3",
							children: [
								"Gestão de leads e fluxo comercial",
								"Agenda de orientações e sprint",
								"Acesso exclusivo para consultores"
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-primary mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, item))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-3 rounded-2xl md:rounded-3xl bg-secondary border border-border p-6 md:p-10 flex flex-col justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-light tracking-tight",
								children: mode === "signin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Entrar no ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold",
									children: "painel"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Criar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold",
									children: "conta"
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm text-muted-foreground",
								children: "Acesso restrito à equipe Orientamais."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-full bg-card border border-border p-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => switchMode("signin"),
									className: `rounded-full px-4 py-1.5 text-xs font-semibold transition ${mode === "signin" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`,
									children: "Entrar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => switchMode("signup"),
									className: `rounded-full px-4 py-1.5 text-xs font-semibold transition ${mode === "signup" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`,
									children: "Criar conta"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "mt-8 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "login-email",
									className: "text-xs font-semibold text-muted-foreground",
									children: "E-mail"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "login-email",
									required: true,
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "voce@orientamais.com.br",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "login-password",
									className: "text-xs font-semibold text-muted-foreground",
									children: "Senha"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-password",
										required: true,
										type: showPassword ? "text" : "password",
										minLength: 6,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										spellCheck: false,
										autoCapitalize: "off",
										autoCorrect: "off",
										placeholder: "Mínimo de 6 caracteres",
										className: "w-full rounded-xl bg-input border border-border px-4 py-3 pr-11 text-sm focus:border-foreground focus:outline-none transition"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPassword((v) => !v),
										"aria-label": showPassword ? "Ocultar senha" : "Mostrar senha",
										className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition",
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								})] }),
								err && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive",
									children: err
								}),
								msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-border bg-card px-4 py-3 text-xs text-foreground",
									children: msg
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									disabled: loading,
									type: "submit",
									className: "w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold py-3.5 hover:opacity-90 transition disabled:opacity-60",
									children: loading ? "Aguarde..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [mode === "signin" ? "Entrar no painel" : "Criar conta", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })] })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-center text-xs text-muted-foreground",
							children: [mode === "signin" ? "Ainda não tem acesso? " : "Já possui uma conta? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => switchMode(mode === "signin" ? "signup" : "signin"),
								className: "font-semibold text-foreground underline underline-offset-4 hover:opacity-80 transition",
								children: mode === "signin" ? "Criar conta" : "Fazer login"
							})]
						})
					]
				})]
			})
		})]
	});
}
export { LoginPage as component };
