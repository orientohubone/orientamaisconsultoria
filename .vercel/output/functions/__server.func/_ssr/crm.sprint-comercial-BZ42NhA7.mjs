import { o as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as CrmShell } from "./CrmShell-C0l_2Klf.mjs";
import { $ as CalendarCheck, D as Lightbulb, O as Handshake, U as CircleDot, W as CircleCheck, Z as ChartColumn, a as TrendingUp, b as MessageCircle, l as Send, r as Users, s as Target, tt as ArrowRight } from "../_libs/lucide-react.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as supabase } from "./client-B1pZYDSU.mjs";
// node_modules/.nitro/vite/services/ssr/assets/crm.sprint-comercial-BZ42NhA7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GOALS = [
	{
		label: "Ativações",
		value: "200",
		icon: Users,
		tone: "text-sky-600 bg-sky-500/10"
	},
	{
		label: "Conversas",
		value: "70",
		icon: MessageCircle,
		tone: "text-violet-600 bg-violet-500/10"
	},
	{
		label: "Orienta+",
		value: "20",
		icon: CalendarCheck,
		tone: "text-amber-600 bg-amber-500/10"
	},
	{
		label: "Propostas",
		value: "8",
		icon: Send,
		tone: "text-rose-600 bg-rose-500/10"
	},
	{
		label: "Fechamentos",
		value: "2–3",
		icon: TrendingUp,
		tone: "text-emerald-600 bg-emerald-500/10"
	}
];
var MODULES = [
	{
		code: "S1",
		title: "Gerar",
		text: "Criar oportunidades de conversa.",
		icon: Users
	},
	{
		code: "S2",
		title: "Conectar",
		text: "Transformar atenção em relacionamento.",
		icon: MessageCircle
	},
	{
		code: "S3",
		title: "Descobrir",
		text: "Identificar contexto, dor e intenção.",
		icon: CircleDot
	},
	{
		code: "S4",
		title: "Diagnosticar",
		text: "Usar o Orienta+ para aprofundar.",
		icon: Lightbulb
	},
	{
		code: "S5",
		title: "Direcionar",
		text: "Mapear oportunidade e prioridade.",
		icon: Target
	},
	{
		code: "S6",
		title: "Converter",
		text: "Oferta, proposta e fechamento.",
		icon: Handshake
	},
	{
		code: "S7",
		title: "Aprender",
		text: "Transformar dados em inteligência.",
		icon: ChartColumn
	}
];
var PIPELINE = [
	["Novo contato", "Origem e segmento registrados"],
	["Ativado", "Primeira abordagem enviada"],
	["Respondeu", "Conversa iniciada"],
	["Qualificação", "C1 a C5 registrados"],
	["Qualificado", "Q2 ou Q3"],
	["Orienta+ agendado", "Data e decisor confirmados"],
	["Orienta+ realizado", "Diagnóstico salvo"],
	["Oportunidade", "Impacto, urgência e solução"],
	["Proposta", "Escopo e investimento enviados"],
	["Negociação", "Objeção e decisor registrados"],
	["Fechado", "Onboarding para entrega"]
];
var DAYS = [
	[
		"01",
		"Preparar",
		"CRM, listas, ICP e primeiras ativações"
	],
	[
		"02",
		"Conectar",
		"Social selling e conversas"
	],
	[
		"03",
		"Qualificar",
		"Problemas, necessidade e intenção"
	],
	[
		"04",
		"Diagnosticar",
		"Aumentar a agenda do Orienta+"
	],
	[
		"05",
		"Ofertar",
		"Propostas e revisão intermediária"
	],
	[
		"06",
		"Otimizar",
		"Dobrar o que funciona"
	],
	[
		"07",
		"Indicar",
		"Parceiros, clientes e rede"
	],
	[
		"08",
		"Converter",
		"Propostas, objeções e negociação"
	],
	[
		"09",
		"Recuperar",
		"Retomadas e novas conversas"
	],
	[
		"10",
		"Aprender",
		"Fechamento e inteligência"
	]
];
function SprintComercial() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 px-5 py-6 md:px-8 md:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-3xl border border-primary/20 bg-primary/10 p-6 md:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.2em] text-primary",
							children: "10 dias úteis"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-2xl font-bold tracking-tight md:text-3xl",
							children: "Sprint Comercial Orientohub"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground md:text-base",
							children: "Uma máquina de geração, diagnóstico e conversão de oportunidades. O Orienta+ é a ponte entre a dor percebida e a solução certa do OrientoHub."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5",
					children: GOALS.map(({ label, value, icon: Icon, tone }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border/60 bg-background/70 p-3 backdrop-blur",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex h-8 w-8 items-center justify-center rounded-lg ${tone}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 text-xl font-bold",
								children: value
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: label
							})
						]
					}, label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wider text-primary",
					children: "Arquitetura operacional"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 text-lg font-bold",
					children: "Do primeiro sinal à inteligência comercial"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden text-xs text-muted-foreground md:block",
					children: "Cada módulo deixa um dado para a próxima decisão."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 sm:grid-cols-2 xl:grid-cols-7",
				children: MODULES.map(({ code, title, text, icon: Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-2xl border border-border/70 bg-card/70 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-primary",
								children: code
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-muted-foreground" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mt-5 font-bold",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-5 text-muted-foreground",
							children: text
						}),
						index < MODULES.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-background p-1 text-primary xl:block" })
					]
				}, code))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 xl:grid-cols-[1.35fr_0.65fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card/70 p-5 md:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-primary/10 p-2 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-primary",
							children: "A ponte"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 text-lg font-bold",
							children: "Como o Orienta+ abre caminho para o OrientoHub"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-3 sm:grid-cols-4",
						children: [
							[
								"1",
								"Dor",
								"O empreendedor relata o que está travando."
							],
							[
								"2",
								"Diagnóstico",
								"O Orienta+ esclarece cenário e gargalos."
							],
							[
								"3",
								"Prioridade",
								"Mapeia o problema que vale resolver agora."
							],
							[
								"4",
								"Solução",
								"O OrientoHub propõe um próximo passo focal."
							]
						].map(([number, title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative rounded-xl bg-secondary/45 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-primary",
									children: ["0", number]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-3 text-sm font-bold",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs leading-5 text-muted-foreground",
									children: text
								}),
								index < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-card p-1 text-primary sm:block" })
							]
						}, number))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-amber-500/25 bg-amber-500/5 p-5 md:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-amber-700",
							children: "Regra central"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-xl font-bold",
							children: "Nenhum lead sem próxima ação."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "Em cada etapa, registre o status atual, a data e a ação que fará a oportunidade avançar."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-xl border border-amber-500/20 bg-background/60 p-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status:" }),
								" proposta enviada",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Próxima ação:" }),
								" follow-up em 24 horas"
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card/70 p-5 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wider text-primary",
					children: "Pipeline no CRM"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 text-lg font-bold",
					children: "O que precisa acontecer para avançar"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
					children: [PIPELINE.map(([stage, condition], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 rounded-xl border border-border/60 bg-background/55 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary",
							children: index + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold",
							children: stage
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-5 text-muted-foreground",
							children: condition
						})] })]
					}, stage)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 rounded-xl border border-dashed border-muted-foreground/40 bg-muted/30 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold",
							children: "Nutrição ou perdido"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-5 text-muted-foreground",
							children: "Motivo e data de retomada registrados."
						})] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wider text-primary",
					children: "Ritmo da Sprint"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 text-lg font-bold",
					children: "Plano de 10 dias úteis"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-5",
					children: DAYS.map(([day, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border/70 bg-card/70 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-bold text-primary",
								children: day
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mt-4 font-bold",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-5 text-muted-foreground",
								children: text
							})
						]
					}, day))
				})
			] })
		]
	});
}
function SprintComercialPage() {
	const navigate = useNavigate();
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => {
			if (!data.session) {
				navigate({ to: "/login" });
				return;
			}
			setReady(true);
		});
	}, [navigate]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center text-muted-foreground",
		children: "Carregando..."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrmShell, {
		title: "Sprint Comercial",
		subtitle: "A operação que conecta Orienta+ e OrientoHub.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprintComercial, {})
	});
}
export { SprintComercialPage as component };
