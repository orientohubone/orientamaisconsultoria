import { o as __toESM } from "../_runtime.mjs";
import { B as Clock3, D as Lightbulb, H as ClipboardCheck, I as Crosshair, Q as CalendarDays, W as CircleCheck, X as ChartPie, Z as ChartColumn, a as TrendingUp, f as Rocket, r as Users, s as Target, tt as ArrowRight, u as Search, x as Megaphone } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-P78r0jif.mjs";
import { t as logo_orientamais_default } from "./logo orientamais-BoAgi4Aj.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Calendar } from "./calendar-C81pZZM-.mjs";
import { r as createServerFn } from "./server-BUAdFWds.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-C0_S3vTJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fernando_hero_default = "/assets/fernando-hero-cjiGR9kG.jpg";
var bookingSchema = objectType({
	nome: stringType().trim().min(1, "Informe seu nome.").max(200),
	whatsapp: stringType().trim().min(5, "Informe seu WhatsApp.").max(30),
	tipo_negocio: stringType().trim().max(200).optional().nullable(),
	cnpj: stringType().trim().max(40).optional().nullable(),
	solucoes_prestadas: stringType().trim().max(2e3).optional().nullable(),
	desafios_reais: stringType().trim().max(2e3).optional().nullable(),
	objetivos_organizacionais: stringType().trim().max(2e3).optional().nullable(),
	agendado_para: stringType().datetime({ message: "Escolha uma data e horário válidos." })
});
var getBookedSlots = createServerFn({ method: "GET" }).handler(createSsrRpc("c6c79508ca8b2801396150865790983cbe01447998b94451cbc5f2ca948c513e"));
var createPublicBooking = createServerFn({ method: "POST" }).validator((input) => bookingSchema.parse(input)).handler(createSsrRpc("67c2afc37d061c94cd16d62c5625b53614217ebd59724d06f1a13980922d461e"));
var solucoes = [
	{
		icon: Crosshair,
		title: "Posicionamento",
		desc: "Clareza sobre quem você é, o que faz e para quem faz."
	},
	{
		icon: Megaphone,
		title: "Marketing e Comunicação",
		desc: "Mensagem certa para atrair, conectar e converter."
	},
	{
		icon: Users,
		title: "Gestão e Processos",
		desc: "Organização que aumenta produtividade e reduz perdas."
	},
	{
		icon: TrendingUp,
		title: "Vendas e Resultados",
		desc: "Estratégias para vender mais, com previsibilidade."
	},
	{
		icon: ChartPie,
		title: "Análise e Planejamento",
		desc: "Decisões baseadas em dados e visão de futuro."
	}
];
var etapas = [
	{
		n: "1",
		icon: ClipboardCheck,
		title: "Diagnóstico",
		desc: "Entendemos seu negócio e os desafios reais."
	},
	{
		n: "2",
		icon: Search,
		title: "Análise",
		desc: "Mergulho profundo para encontrar oportunidades."
	},
	{
		n: "3",
		icon: Lightbulb,
		title: "Discovery",
		desc: "Mapeamos soluções prestadas, recursos e prioridades para sustentar a estratégia."
	},
	{
		n: "4",
		icon: Rocket,
		title: "Execução",
		desc: "Implementação com orientação prática."
	},
	{
		n: "5",
		icon: ChartColumn,
		title: "Resultados",
		desc: "Acompanhamento para garantir crescimento."
	}
];
function Pill({ children, dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold ${dark ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`,
		children
	});
}
function LogoBadge() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full bg-accent px-4 py-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: logo_orientamais_default,
			alt: "Orientamais",
			className: "h-6 w-auto"
		})
	});
}
var TIME_SLOTS = Array.from({ length: 27 }, (_, index) => {
	const minutes = 540 + index * 30;
	return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});
function buildSlotDate(date, time) {
	const [hours, minutes] = time.split(":").map(Number);
	const slot = new Date(date);
	slot.setHours(hours, minutes, 0, 0);
	return slot;
}
function Index() {
	const fetchBookedSlots = useServerFn(getBookedSlots);
	const submitPublicBooking = useServerFn(createPublicBooking);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [confirmedSlot, setConfirmedSlot] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [bookedSlots, setBookedSlots] = (0, import_react.useState)([]);
	const [selectedDate, setSelectedDate] = (0, import_react.useState)(void 0);
	const [selectedTime, setSelectedTime] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		nome: "",
		whatsapp: "",
		tipo_negocio: "",
		cnpj: "",
		solucoes_prestadas: "",
		desafios_reais: "",
		objetivos_organizacionais: ""
	});
	const refreshSlots = (0, import_react.useCallback)(async () => {
		try {
			const slots = await fetchBookedSlots();
			setBookedSlots(slots);
		} catch {}
	}, [fetchBookedSlots]);
	(0, import_react.useEffect)(() => {
		refreshSlots();
		const interval = setInterval(refreshSlots, 3e4);
		const onFocus = () => refreshSlots();
		window.addEventListener("focus", onFocus);
		return () => {
			clearInterval(interval);
			window.removeEventListener("focus", onFocus);
		};
	}, [refreshSlots]);
	const blockedTimestamps = (0, import_react.useMemo)(() => new Set(bookedSlots.map((iso) => new Date(iso).getTime())), [bookedSlots]);
	const todayStart = (0, import_react.useMemo)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d;
	}, []);
	const maxCalendarDate = (0, import_react.useMemo)(() => new Date(todayStart.getFullYear() + 1, 11, 31), [todayStart]);
	const isSlotUnavailable = (0, import_react.useCallback)((date, time) => {
		const slot = buildSlotDate(date, time);
		if (slot.getTime() <= Date.now()) return true;
		return blockedTimestamps.has(slot.getTime());
	}, [blockedTimestamps]);
	const isDateDisabled = (0, import_react.useCallback)((date) => {
		const day = date.getDay();
		if (day === 0 || day === 6) return true;
		if (date < todayStart) return true;
		return TIME_SLOTS.every((time) => isSlotUnavailable(date, time));
	}, [isSlotUnavailable, todayStart]);
	(0, import_react.useEffect)(() => {
		if (selectedDate && selectedTime && isSlotUnavailable(selectedDate, selectedTime)) setSelectedTime("");
	}, [
		isSlotUnavailable,
		selectedDate,
		selectedTime
	]);
	async function handleSubmit(e) {
		e.preventDefault();
		setError(null);
		if (!selectedDate || !selectedTime) {
			setError("Escolha o melhor dia e horário para a sua orientação.");
			return;
		}
		const scheduledAt = buildSlotDate(selectedDate, selectedTime);
		if (isSlotUnavailable(selectedDate, selectedTime)) {
			setError("Este horário acabou de ser ocupado. Escolha outro horário disponível.");
			setSelectedTime("");
			refreshSlots();
			return;
		}
		setLoading(true);
		try {
			const res = await submitPublicBooking({ data: {
				nome: form.nome.trim(),
				whatsapp: form.whatsapp.trim(),
				tipo_negocio: form.tipo_negocio.trim() || null,
				cnpj: form.cnpj.trim() || null,
				solucoes_prestadas: form.solucoes_prestadas.trim() || null,
				desafios_reais: form.desafios_reais.trim() || null,
				objetivos_organizacionais: form.objetivos_organizacionais.trim() || null,
				agendado_para: scheduledAt.toISOString()
			} });
			setConfirmedSlot(res.agendado_para);
			setSent(true);
			refreshSlots();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Não foi possível enviar agora. Tente novamente.");
			refreshSlots();
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-landing min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 bg-background/80 backdrop-blur border-b border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoBadge, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden md:flex items-center gap-8 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#sobre",
									className: "hover:text-foreground transition",
									children: "Sobre"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#solucoes",
									className: "hover:text-foreground transition",
									children: "Soluções"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#etapas",
									className: "hover:text-foreground transition",
									children: "Etapas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/crm",
									className: "hover:text-foreground transition",
									children: "Painel"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#agendar",
							className: "inline-flex items-center gap-2 rounded-full bg-primary px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-primary-foreground hover:opacity-90 transition shrink-0",
							children: ["Quero minha vaga ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 md:h-4 md:w-4" })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "relative overflow-hidden",
				style: { background: "var(--surface-stage)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-24 xl:pt-28 grid md:grid-cols-2 gap-6 md:gap-12 items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative order-2 md:order-1 md:self-stretch h-[430px] sm:h-[460px] md:h-auto md:min-h-[500px] lg:min-h-[560px] xl:min-h-[660px] 2xl:min-h-[740px] -mx-4 md:mx-0 md:-mt-24 xl:-mt-28 md:-ml-[calc(max(0px,(100vw-72rem)/2)+1.5rem)] bg-[linear-gradient(to_bottom,var(--surface-stage)_0%,var(--surface-stage)_60%,var(--background)_100%)] md:bg-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: fernando_hero_default,
								alt: "Fernando Ramalho — Consultor Orientamais",
								className: "absolute inset-0 h-full w-full object-cover object-[50%_48%] md:object-[50%_42%] xl:object-[50%_40%] [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_4%,rgba(0,0,0,0.85)_8%,black_13%,black_72%,rgba(0,0,0,0.92)_78%,rgba(0,0,0,0.72)_84%,rgba(0,0,0,0.42)_90%,rgba(0,0,0,0.14)_96%,transparent_100%)] md:[mask-image:none]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden md:block absolute inset-y-0 right-0 w-2/5 pointer-events-none",
								style: { background: "linear-gradient(to right, transparent, var(--surface-stage))" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden md:block absolute inset-x-0 bottom-0 h-1/3 pointer-events-none",
								style: { background: "linear-gradient(to bottom, transparent, var(--surface-stage))" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/selo-orientamais.png",
								alt: "Selo Orientação Individual 100% Gratuita — Vagas Limitadas",
								className: "pointer-events-none select-none absolute z-10 right-3 top-[44%] sm:right-5 md:right-6 md:top-[52%] w-24 sm:w-28 md:w-32 lg:w-36 xl:w-40 h-auto -rotate-6 drop-shadow-[0_12px_24px_rgba(0,0,0,0.28)]"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "order-1 md:order-2 pb-2 md:pb-24 xl:pb-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Orientação 100% gratuita" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 md:mt-6 text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.15rem] leading-[1.1] md:leading-[1.05] tracking-tight font-light",
								children: [
									"Orientação que gera ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-extrabold",
										children: "clareza."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Decisão que gera ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-extrabold",
										children: "resultado."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 md:mt-6 text-sm md:text-base lg:text-lg text-muted-foreground max-w-md xl:max-w-lg",
								children: "Soluções práticas para empreendedores que querem crescer com estratégia, método e direção."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#agendar",
									className: "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm md:text-base font-semibold text-primary-foreground hover:opacity-90 transition",
									children: ["Agendar orientação gratuita ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#solucoes",
									className: "inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm md:text-base font-semibold hover:bg-secondary transition",
									children: "Ver soluções"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "sobre",
				className: "max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Sobre a orientação" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-5 md:mt-6 mx-auto max-w-2xl text-2xl md:text-4xl leading-snug font-light",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold",
								children: "Orientação"
							}),
							" gratuita para empreendedores que querem crescer com ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold",
								children: "estratégia"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 md:mt-16 grid sm:grid-cols-3 gap-8 md:gap-12",
						children: [
							{
								icon: Target,
								label: "Foco",
								desc: "No que realmente gera resultado para o seu negócio."
							},
							{
								icon: Lightbulb,
								label: "Estratégia",
								desc: "Para competir melhor e se posicionar no mercado."
							},
							{
								icon: TrendingUp,
								label: "Crescimento",
								desc: "Com direção, métrica e ação em cada etapa."
							}
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto h-12 w-12 md:h-14 md:w-14 rounded-full bg-primary flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "h-5 w-5 md:h-6 md:w-6 text-primary-foreground" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 md:mt-5 text-lg md:text-xl font-semibold",
								children: p.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 md:mt-3 text-sm text-muted-foreground max-w-[15rem] mx-auto",
								children: p.desc
							})
						] }, p.label))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "solucoes",
				className: "max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-2 gap-4 md:gap-8 items-start mb-8 md:mb-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Soluções" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 md:mt-5 text-2xl md:text-4xl leading-tight font-medium",
						children: "O que você vai destravar na sessão"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground md:pt-12 max-w-md",
						children: "Cada orientação é construída a partir da realidade do seu negócio. Trabalhamos os pilares que mais influenciam o crescimento: posicionamento, comunicação, gestão, vendas e planejamento."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-3 md:gap-4",
					children: [solucoes.map((s, i) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl md:rounded-3xl p-5 md:p-7 min-h-[140px] md:min-h-[200px] flex flex-col justify-between ${i === 0 ? "bg-primary text-primary-foreground md:col-span-2" : i === 2 ? "bg-accent text-accent-foreground" : "bg-secondary text-foreground border border-border"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "h-5 w-5 md:h-6 md:w-6 opacity-80" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 md:mt-4 text-lg md:text-xl font-semibold",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 md:mt-2 text-sm opacity-75 max-w-sm",
									children: s.desc
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 md:mt-6 text-xs font-semibold opacity-60",
								children: ["0", i + 1]
							})]
						}, s.title);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#agendar",
						className: "rounded-2xl md:rounded-3xl p-5 md:p-7 min-h-[140px] md:min-h-[200px] flex flex-col justify-between bg-card border border-dashed border-border hover:border-foreground transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5 md:h-6 md:w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg md:text-xl font-semibold",
							children: "Comece agora"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 md:mt-2 text-sm text-muted-foreground",
							children: "Reserve sua vaga gratuita."
						})] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "etapas",
				className: "max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-24 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Como funciona" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-5 md:mt-6 text-2xl md:text-4xl font-light",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-extrabold",
							children: "5 passos"
						}), " até o seu próximo nível"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-10",
						children: etapas.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "last:col-span-2 md:last:col-span-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto h-12 w-12 md:h-14 md:w-14 rounded-full bg-primary flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(e.icon, { className: "h-5 w-5 md:h-6 md:w-6 text-primary-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 md:mt-4 text-xs font-semibold text-muted-foreground",
									children: ["Etapa ", e.n]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 text-base md:text-lg font-semibold",
									children: e.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 md:mt-2 text-xs md:text-sm text-muted-foreground max-w-[14rem] mx-auto",
									children: e.desc
								})
							]
						}, e.n))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "proposito",
				className: "max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl md:rounded-3xl bg-[var(--surface-stage)] border border-border p-6 sm:p-8 md:p-12 grid md:grid-cols-12 gap-8 md:gap-10 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Propósito" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-5 text-2xl sm:text-3xl md:text-4xl font-light leading-tight tracking-tight",
								children: ["Por que essa orientação é ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold",
									children: "100% gratuita?"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 md:mt-5 text-sm md:text-base text-muted-foreground leading-relaxed max-w-xl",
								children: "Eu tenho muitos motivos para cobrar, mas decidi entregar totalmente gratuito. Isso faz parte do meu propósito com empreendedores no Brasil, desenvolvimento de negócios e fomento da inovação."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center gap-2.5 text-xs md:text-sm font-semibold text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fernando Ramalho — Orientamais" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-5 space-y-3",
						children: [
							{
								icon: Users,
								title: "Empreendedores no Brasil",
								desc: "Apoio real para quem constrói e movimenta negócios todos os dias."
							},
							{
								icon: TrendingUp,
								title: "Desenvolvimento de negócios",
								desc: "Mais clareza, estrutura e estratégia para destravar o crescimento."
							},
							{
								icon: Lightbulb,
								title: "Fomento da inovação",
								desc: "Visão moderna e soluções práticas aplicadas à realidade da sua empresa."
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-card border border-border p-4 md:p-5 flex items-start gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-9 w-9 rounded-full bg-primary flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4 text-primary-foreground" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm md:text-base font-semibold",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs md:text-sm text-muted-foreground",
								children: item.desc
							})] })]
						}, item.title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "agendar",
				className: "max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-5 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden md:col-span-2 md:self-start md:sticky md:top-24 md:min-h-[540px] rounded-2xl md:rounded-3xl bg-accent text-accent-foreground p-6 md:p-10 flex flex-col justify-between",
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Garanta sua vaga" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "mt-5 md:mt-6 text-2xl md:text-3xl font-light leading-tight",
										children: ["Empreendedor, você não precisa ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-extrabold",
											children: "fazer tudo sozinho."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 md:mt-4 text-sm text-accent-foreground/85",
										children: "Você precisa de direção, estratégia e alguém ao seu lado para te ajudar a chegar lá."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "relative z-10 mt-6 md:mt-10 space-y-2.5 md:space-y-3",
								children: [
									"Sessão 100% gratuita e sem compromisso",
									"Diagnóstico personalizado do seu negócio",
									"Plano de ação prático para os próximos passos"
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-primary mt-0.5 shrink-0" }),
										" ",
										t
									]
								}, t))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-3 rounded-2xl md:rounded-3xl bg-secondary border border-border p-6 md:p-10",
						children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-full flex flex-col items-center justify-center text-center py-12",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-14 w-14 rounded-full bg-primary flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-7 w-7 text-primary-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 text-2xl font-bold",
									children: "Vaga reservada!"
								}),
								confirmedSlot && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-1.5 text-sm font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-primary" }),
										new Date(confirmedSlot).toLocaleDateString("pt-BR", {
											weekday: "short",
											day: "2-digit",
											month: "2-digit",
											year: "numeric"
										}),
										" ",
										"às",
										" ",
										new Date(confirmedSlot).toLocaleTimeString("pt-BR", {
											hour: "2-digit",
											minute: "2-digit"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-muted-foreground text-sm max-w-sm",
									children: "Sua orientação já está confirmada na nossa agenda. Em breve entraremos em contato pelo WhatsApp."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "Nome"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "text",
									value: form.nome,
									onChange: (e) => setForm({
										...form,
										nome: e.target.value
									}),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "Seu nome",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "WhatsApp"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "tel",
									value: form.whatsapp,
									onChange: (e) => setForm({
										...form,
										whatsapp: e.target.value
									}),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "(00) 00000-0000",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground",
										children: "Seu negócio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: form.tipo_negocio,
										onChange: (e) => setForm({
											...form,
											tipo_negocio: e.target.value
										}),
										spellCheck: false,
										autoCapitalize: "off",
										autoCorrect: "off",
										placeholder: "O que você faz?",
										className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground",
										children: "CNPJ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: form.cnpj,
										onChange: (e) => setForm({
											...form,
											cnpj: e.target.value
										}),
										spellCheck: false,
										autoCapitalize: "off",
										autoCorrect: "off",
										placeholder: "Opcional",
										className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "Soluções prestadas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: form.solucoes_prestadas,
									onChange: (e) => setForm({
										...form,
										solucoes_prestadas: e.target.value
									}),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "Liste as soluções que você já entrega hoje",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition resize-none"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "Desafios reais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: form.desafios_reais,
									onChange: (e) => setForm({
										...form,
										desafios_reais: e.target.value
									}),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "O que mais te trava hoje?",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition resize-none"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "Objetivos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: form.objetivos_organizacionais,
									onChange: (e) => setForm({
										...form,
										objetivos_organizacionais: e.target.value
									}),
									spellCheck: false,
									autoCapitalize: "off",
									autoCorrect: "off",
									placeholder: "Onde você quer chegar?",
									className: "mt-1.5 w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:border-foreground focus:outline-none transition resize-none"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-card border border-border p-4 md:p-5 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-sm font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolha o melhor dia e horário" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[0.7rem] text-muted-foreground font-medium",
												children: "Seg a Sex • 09:00 às 22:00"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid lg:grid-cols-[auto_1fr] gap-4 items-start",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl border border-border bg-secondary/40 p-2 flex justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
													mode: "single",
													captionLayout: "dropdown",
													selected: selectedDate,
													onSelect: (date) => {
														setSelectedDate(date);
														setSelectedTime("");
													},
													startMonth: todayStart,
													endMonth: maxCalendarDate,
													disabled: isDateDisabled,
													formatters: { formatMonthDropdown: (date) => date.toLocaleDateString("pt-BR", { month: "short" }) }
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-xs font-semibold text-muted-foreground",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedDate ? `Horários para ${selectedDate.toLocaleDateString("pt-BR")}` : "Selecione um dia útil no calendário" })]
												}), selectedDate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-3 sm:grid-cols-4 gap-2",
													children: TIME_SLOTS.map((time) => {
														const unavailable = isSlotUnavailable(selectedDate, time);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: unavailable,
															onClick: () => setSelectedTime(time),
															className: `rounded-lg border px-2 py-2 text-xs font-semibold transition ${selectedTime === time ? "border-primary bg-primary text-primary-foreground" : unavailable ? "border-border/50 bg-muted/50 text-muted-foreground/45 line-through cursor-not-allowed" : "border-border bg-background hover:border-foreground"}`,
															children: time
														}, time);
													})
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-xl border border-dashed border-border px-4 py-8 text-center text-xs text-muted-foreground",
													children: "Clique em uma data de segunda a sexta para ver os horários disponíveis."
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[0.72rem] text-muted-foreground leading-relaxed",
											children: [
												"Atendimento disponível de ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "segunda a sexta, das 09:00 às 22:00" }),
												". Sábados e domingos apenas mediante consulta prévia de viabilidade com o consultor."
											]
										})
									]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-destructive",
									children: error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									disabled: loading,
									type: "submit",
									className: "w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold py-3.5 hover:opacity-90 transition disabled:opacity-60",
									children: loading ? "Enviando..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Garantir minha vaga ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })] })
								})
							]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoBadge, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted-foreground",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Orientamais. Todos os direitos reservados."
						]
					})]
				})
			})
		]
	});
}
export { Index as component };
