import { o as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { K as ChevronRight, Q as CalendarDays, R as Copy, V as Clipboard, Y as Check, b as MessageCircle, s as Target } from "../_libs/lucide-react.mjs";
import { n as CrmShell } from "./CrmShell-xk7AsITb.mjs";
import { t as supabase } from "./client-B1pZYDSU.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/crm.fluxo-vendedor-CRDgymzf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		title: "Primeiro contato",
		text: `Oi, [nome]! Tudo bem?

Aqui é o Fernando, do Orientohub.

Estou conhecendo alguns empreendedores e negócios da região e queria aproveitar para conhecer um pouco mais sobre a [empresa].

Como estão as coisas por aí hoje?`
	},
	{
		title: "Depois da resposta",
		text: `Legal. E olhando para o negócio hoje, tem alguma área que você sente que poderia estar performando melhor?

Pode ser vendas, marketing, processos, gestão, tecnologia ou até alguma questão que você ainda não conseguiu identificar exatamente.`
	},
	{
		title: "Explorar o problema",
		text: `Entendi.

E isso hoje é algo que já está impactando o negócio ou é mais uma oportunidade que você percebe que poderia aproveitar melhor?`
	},
	{
		title: "Fazer a ponte",
		text: `Te perguntei porque temos uma iniciativa no Orientohub chamada Orienta+ Empreendedores.

É um programa gratuito em que sentamos com o empreendedor para olhar o negócio de forma mais ampla.

A partir dessa conversa, fazemos um diagnóstico, identificamos oportunidades e estruturamos um plano de ação com os próximos passos.`
	},
	{
		title: "Convite",
		text: `Pelo que você me contou, acho que faria sentido olhar principalmente para [problema/oportunidade mencionada pela pessoa].

Se você topar, posso abrir um horário para fazermos esse diagnóstico juntos.

Sem custo.`
	},
	{
		title: "Agendamento",
		text: `Tenho alguns horários disponíveis.

Qual período costuma ser melhor para você: manhã ou tarde?`
	}
];
var INTERESTED_FLOW = `Oi, [nome]! Tudo bem?

Aqui é o Fernando, do Orientohub.

Vi seu interesse no Orienta+ Empreendedores.

A proposta é bem prática: entender o momento atual do seu negócio, identificar possíveis gargalos e oportunidades e, a partir disso, construir um plano de ação com você.

Antes de agendarmos, queria entender uma coisa:

qual é o principal desafio que você gostaria de resolver no seu negócio hoje?`;
function FluxoVendedorPage() {
	const navigate = useNavigate();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => {
			if (!data.session) {
				navigate({ to: "/login" });
				return;
			}
			setReady(true);
		});
	}, [navigate]);
	async function copyStep(index, text) {
		await navigator.clipboard.writeText(text);
		setCopied(index);
		window.setTimeout(() => setCopied(null), 2200);
	}
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center text-muted-foreground",
		children: "Carregando..."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrmShell, {
		title: "Fluxo vendedor",
		subtitle: "Roteiros de prospecção e conversão para o Orienta+ Empreendedores.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-6 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3xl border border-primary/20 bg-card/70 p-6 md:p-8",
					style: { boxShadow: "var(--shadow-card)" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-5 md:flex-row md:items-start md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }), " PROSPECÇÃO ORIENTA+"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold md:text-3xl",
								children: "Fluxo vendedor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-2xl text-sm leading-6 text-muted-foreground",
								children: "Escolha o roteiro conforme o contato: novos empreendedores ou pessoas que já demonstraram interesse no programa."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-primary" }), " 2 roteiros disponíveis"]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-7 rounded-2xl border border-primary/30 bg-primary/5 p-5",
					style: { boxShadow: "var(--shadow-card)" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }), " Para quem já conhece o programa"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 text-lg font-bold",
							children: "Retomada de interesse"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => copyStep(-1, INTERESTED_FLOW),
							className: "inline-flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-background/70 px-3 py-1.5 text-xs font-bold transition hover:border-primary hover:text-primary",
							children: [copied === -1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), copied === -1 ? "Copiado" : "Copiar mensagem"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 whitespace-pre-line rounded-xl border border-primary/15 bg-background/50 p-4 text-sm leading-6 text-foreground/90",
						children: INTERESTED_FLOW
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center gap-2 text-sm font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-primary" }), " Para novos contatos"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "relative rounded-2xl border border-border bg-card/65 p-5 backdrop-blur",
							style: { boxShadow: "var(--shadow-card)" },
							children: [index < STEPS.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-8 top-full z-0 h-4 border-l border-dashed border-primary/35" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground",
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-bold",
											children: step.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => copyStep(index, step.text),
											className: "inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs font-bold transition hover:border-primary hover:text-primary",
											children: [copied === index ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), copied === index ? "Copiado" : "Copiar mensagem"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 whitespace-pre-line rounded-xl border border-border/60 bg-background/45 p-4 text-sm leading-6 text-foreground/90",
										children: step.text
									})]
								})]
							})]
						}, step.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-col gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Objetivo final:" }), " agendar o diagnóstico gratuito com o empreendedor."] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1 text-xs font-bold text-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, { className: "h-3.5 w-3.5" }),
							" Personalize os campos entre colchetes",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })
						]
					})]
				})
			]
		})
	});
}
export { FluxoVendedorPage as component };
