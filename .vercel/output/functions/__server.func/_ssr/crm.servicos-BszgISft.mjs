import { o as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-B1pZYDSU.mjs";
import { E as ListChecks, F as DollarSign, G as ChevronUp, J as ChevronDown, L as CreditCard, R as Copy, T as LoaderCircle, _ as Package, c as Sparkles, d as Save, m as Plus, o as Trash2, p as Power, u as Search, y as MessageSquareText, z as Clock } from "../_libs/lucide-react.mjs";
import { n as CrmShell } from "./CrmShell-xk7AsITb.mjs";
import { c as formatBRL, i as PAYMENT_LABELS, l as parseEntregaveis, s as buildServiceWhatsAppScripts, t as GENERAL_WHATSAPP_TEMPLATES, u as parseWhatsAppScripts } from "./types-Vh4Yfouc.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/crm.servicos-BszgISft.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicosPage() {
	const navigate = useNavigate();
	const [authReady, setAuthReady] = (0, import_react.useState)(false);
	const [list, setList] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [err, setErr] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [showInactive, setShowInactive] = (0, import_react.useState)(false);
	const [copyFeedback, setCopyFeedback] = (0, import_react.useState)(null);
	const reload = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setErr(null);
		const { data, error } = await supabase.from("services_catalog").select("*").order("nome");
		if (error) setErr(error.message);
		setList((data ?? []).map((c) => ({
			...c,
			entregaveis: parseEntregaveis(c.entregaveis),
			scripts_whatsapp: parseWhatsAppScripts(c.scripts_whatsapp)
		})));
		setLoading(false);
	}, []);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data } = await supabase.auth.getSession();
			if (!data.session) {
				navigate({ to: "/login" });
				return;
			}
			setAuthReady(true);
			await reload();
		})();
	}, [navigate, reload]);
	const filtered = (0, import_react.useMemo)(() => {
		return list.filter((s) => {
			if (!showInactive && !s.ativo) return false;
			if (query) {
				const q = query.toLowerCase();
				return s.nome.toLowerCase().includes(q) || (s.descricao ?? "").toLowerCase().includes(q);
			}
			return true;
		});
	}, [
		list,
		query,
		showInactive
	]);
	const stats = (0, import_react.useMemo)(() => {
		const ativos = list.filter((s) => s.ativo);
		const ticketMedio = ativos.length ? ativos.reduce((acc, s) => acc + Number(s.valor_padrao ?? 0), 0) / ativos.length : 0;
		return {
			total: list.length,
			ativos: ativos.length,
			ticketMedio
		};
	}, [list]);
	async function copyScript(text, label) {
		await copyToClipboard(text);
		setCopyFeedback(`Script "${label}" copiado para a área de transferência.`);
		window.setTimeout(() => setCopyFeedback(null), 2500);
	}
	async function createNew() {
		const { error } = await supabase.from("services_catalog").insert({
			nome: "Novo serviço",
			valor_padrao: 0,
			prazo_dias: 30,
			entregaveis: [],
			scripts_whatsapp: buildServiceWhatsAppScripts({
				nome: "Novo serviço",
				descricao: null,
				entregaveis: [],
				valor_padrao: 0,
				prazo_dias: 30
			}),
			forma_pagamento_padrao: "a_vista",
			parcelas_padrao: 1
		});
		if (error) {
			setErr(error.message);
			return;
		}
		reload();
	}
	if (!authReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center text-muted-foreground",
		children: "Carregando..."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrmShell, {
		title: "Catálogo de serviços",
		subtitle: "Modelos reutilizáveis para montar propostas dos clientes",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: createNew,
			className: "inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-1.5 text-xs font-bold hover:opacity-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Novo serviço"]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-6xl mx-auto px-6 py-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl border border-border bg-card/60 backdrop-blur p-5",
					style: { boxShadow: "var(--shadow-card)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-start justify-between gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "h-3.5 w-3.5" }), "Modelos gerais"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 text-lg font-bold",
									children: "Scripts-base para WhatsApp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground max-w-3xl",
									children: "Use estes textos como ponto de partida para começar a prospecção. Eles já vêm com linguagem comercial leve e espaços para você adaptar ao serviço, ao cliente e ao momento da conversa."
								})
							] })
						}),
						copyFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300",
							children: copyFeedback
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid gap-3 md:grid-cols-2",
							children: GENERAL_WHATSAPP_TEMPLATES.map((template) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-border bg-background/70 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground",
										children: template.categoria
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-1 font-bold",
										children: template.titulo
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => copyScript(template.mensagem, template.titulo),
										className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[0.65rem] font-bold hover:border-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground",
									children: template.mensagem
								})]
							}, template.titulo))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" }),
							label: "Serviços cadastrados",
							value: String(stats.total)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4" }),
							label: "Ativos",
							value: String(stats.ativos),
							accent: "emerald"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-4 w-4" }),
							label: "Ticket médio",
							value: formatBRL(stats.ticketMedio),
							accent: "primary"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-[220px] flex items-center gap-2 rounded-lg border border-border bg-background/60 backdrop-blur px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Buscar serviço...",
							className: "flex-1 bg-transparent text-sm focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: showInactive,
							onChange: (e) => setShowInactive(e.target.checked),
							className: "accent-primary"
						}), "Mostrar inativos"]
					})]
				}),
				err && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive",
					children: err
				}),
				loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Carregando..."]
				}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-border bg-secondary/30 p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-10 w-10 mx-auto text-muted-foreground/60" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: list.length === 0 ? "Nenhum serviço cadastrado ainda." : "Nenhum serviço encontrado."
						}),
						list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: createNew,
							className: "mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-bold hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Criar primeiro serviço"]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: filtered.map((svc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, {
						svc,
						onChange: reload
					}, svc.id))
				})
			]
		})
	});
}
function StatCard({ icon, label, value, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-card/60 backdrop-blur px-4 py-3",
		style: { boxShadow: "var(--shadow-card)" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground",
			children: [
				icon,
				" ",
				label
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mt-1 text-xl font-bold ${accent === "primary" ? "text-primary" : accent === "emerald" ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`,
			children: value
		})]
	});
}
function ServiceCard({ svc, onChange }) {
	const [draft, setDraft] = (0, import_react.useState)(svc.scripts_whatsapp.length > 0 ? svc : {
		...svc,
		scripts_whatsapp: buildServiceWhatsAppScripts(svc)
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [entregavelInput, setEntregavelInput] = (0, import_react.useState)("");
	const [copyFeedback, setCopyFeedback] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setDraft(svc.scripts_whatsapp.length > 0 ? svc : {
			...svc,
			scripts_whatsapp: buildServiceWhatsAppScripts(svc)
		});
	}, [svc]);
	async function save() {
		setSaving(true);
		const { error } = await supabase.from("services_catalog").update({
			nome: draft.nome,
			descricao: draft.descricao,
			valor_padrao: Number(draft.valor_padrao ?? 0),
			prazo_dias: draft.prazo_dias,
			entregaveis: draft.entregaveis,
			scripts_whatsapp: draft.scripts_whatsapp,
			forma_pagamento_padrao: draft.forma_pagamento_padrao,
			parcelas_padrao: draft.parcelas_padrao,
			ativo: draft.ativo
		}).eq("id", svc.id);
		setSaving(false);
		if (!error) onChange();
	}
	async function remove() {
		if (!confirm(`Excluir "${svc.nome}"?`)) return;
		await supabase.from("services_catalog").delete().eq("id", svc.id);
		onChange();
	}
	async function toggleAtivo() {
		const next = !draft.ativo;
		setDraft({
			...draft,
			ativo: next
		});
		await supabase.from("services_catalog").update({ ativo: next }).eq("id", svc.id);
		onChange();
	}
	function addEntregavel() {
		const v = entregavelInput.trim();
		if (!v) return;
		setDraft({
			...draft,
			entregaveis: [...draft.entregaveis, v]
		});
		setEntregavelInput("");
	}
	function addScriptFromTemplate(template) {
		const next = template ? [...draft.scripts_whatsapp, createWhatsAppScript({
			titulo: template.titulo,
			categoria: template.categoria,
			mensagem: template.mensagem
		})] : [...draft.scripts_whatsapp, createEmptyWhatsAppScript()];
		setDraft({
			...draft,
			scripts_whatsapp: next
		});
	}
	function updateScript(idx, patch) {
		const next = [...draft.scripts_whatsapp];
		next[idx] = {
			...next[idx],
			...patch
		};
		setDraft({
			...draft,
			scripts_whatsapp: next
		});
	}
	function removeScript(idx) {
		setDraft({
			...draft,
			scripts_whatsapp: draft.scripts_whatsapp.filter((_, i) => i !== idx)
		});
	}
	function applyDefaultScripts() {
		setDraft({
			...draft,
			scripts_whatsapp: buildServiceWhatsAppScripts(draft)
		});
	}
	async function copyScript(text, label) {
		await copyToClipboard(text);
		setCopyFeedback(`Script "${label}" copiado para a área de transferência.`);
		window.setTimeout(() => setCopyFeedback(null), 2500);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `group rounded-2xl border bg-card/70 backdrop-blur overflow-hidden transition ${draft.ativo ? "border-border hover:border-primary/40" : "border-border/50 opacity-70"}`,
		style: { boxShadow: "var(--shadow-card)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4 border-b border-border/50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft.nome,
							onChange: (e) => setDraft({
								...draft,
								nome: e.target.value
							}),
							className: "w-full bg-transparent text-base font-bold focus:outline-none border-b border-transparent focus:border-primary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-3 w-3" }),
									children: formatBRL(draft.valor_padrao)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
									children: [draft.prazo_dias ?? 0, " dias"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-3 w-3" }),
									children: PAYMENT_LABELS[draft.forma_pagamento_padrao ?? "a_vista"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-3 w-3" }),
									children: [draft.entregaveis.length, " entregáveis"]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: toggleAtivo,
						className: `shrink-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.65rem] font-bold ${draft.ativo ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-border bg-secondary text-muted-foreground"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-3 w-3" }),
							" ",
							draft.ativo ? "Ativo" : "Inativo"
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setExpanded((e) => !e),
				className: "w-full px-4 py-2 text-left text-xs font-semibold text-muted-foreground hover:bg-secondary/40 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expanded ? "Recolher detalhes" : "Editar detalhes" }), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })]
			}),
			expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3 border-t border-border/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
						label: "Descrição",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: draft.descricao ?? "",
							onChange: (e) => setDraft({
								...draft,
								descricao: e.target.value
							}),
							rows: 2,
							placeholder: "Para que serve este serviço?",
							className: "w-full rounded-lg bg-input border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none resize-none"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 md:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
								label: "Valor (R$)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.01",
									min: "0",
									value: draft.valor_padrao ?? 0,
									onChange: (e) => setDraft({
										...draft,
										valor_padrao: Number(e.target.value)
									}),
									className: "w-full rounded-lg bg-input border border-border px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
								label: "Prazo (dias)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: "0",
									value: draft.prazo_dias ?? 0,
									onChange: (e) => setDraft({
										...draft,
										prazo_dias: Number(e.target.value)
									}),
									className: "w-full rounded-lg bg-input border border-border px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
								label: "Pagamento",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: draft.forma_pagamento_padrao ?? "a_vista",
									onChange: (e) => setDraft({
										...draft,
										forma_pagamento_padrao: e.target.value
									}),
									className: "w-full rounded-lg bg-input border border-border px-2 py-2 text-sm focus:border-primary focus:outline-none",
									children: Object.keys(PAYMENT_LABELS).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p,
										children: PAYMENT_LABELS[p]
									}, p))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
								label: "Parcelas",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: "1",
									value: draft.parcelas_padrao ?? 1,
									onChange: (e) => setDraft({
										...draft,
										parcelas_padrao: Number(e.target.value)
									}),
									className: "w-full rounded-lg bg-input border border-border px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
						label: "Entregáveis",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [draft.entregaveis.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[0.65rem] text-muted-foreground w-5",
										children: [i + 1, "."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: e,
										onChange: (ev) => {
											const next = [...draft.entregaveis];
											next[i] = ev.target.value;
											setDraft({
												...draft,
												entregaveis: next
											});
										},
										className: "flex-1 rounded-lg bg-input border border-border px-3 py-1.5 text-sm focus:border-primary focus:outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setDraft({
											...draft,
											entregaveis: draft.entregaveis.filter((_, idx) => idx !== i)
										}),
										className: "p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								]
							}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: entregavelInput,
									onChange: (ev) => setEntregavelInput(ev.target.value),
									onKeyDown: (ev) => {
										if (ev.key === "Enter") {
											ev.preventDefault();
											addEntregavel();
										}
									},
									placeholder: "Adicionar entregável...",
									className: "flex-1 rounded-lg bg-input border border-border px-3 py-1.5 text-sm focus:border-primary focus:outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: addEntregavel,
									className: "inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1.5 text-xs hover:border-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" })
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMini, {
						label: "Scripts de prospecção via WhatsApp",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Crie os textos que sua equipe pode usar para abordar, fazer follow-up e retomar conversas sobre este serviço."
								}),
								draft.scripts_whatsapp.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-dashed border-border bg-secondary/30 p-4 text-sm text-muted-foreground",
									children: "Nenhum script criado ainda. Você pode inserir modelos prontos ou criar um do zero."
								}),
								draft.scripts_whatsapp.map((script, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-border bg-background/70 p-3 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 min-w-0 grid gap-2 md:grid-cols-[12rem_1fr]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: script.titulo,
														onChange: (e) => updateScript(idx, { titulo: e.target.value }),
														placeholder: "Título do script",
														className: "w-full rounded-lg bg-input border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: script.categoria,
														onChange: (e) => updateScript(idx, { categoria: e.target.value }),
														placeholder: "Categoria",
														className: "w-full rounded-lg bg-input border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => copyScript(script.mensagem, script.titulo),
													className: "shrink-0 inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-2 text-[0.65rem] font-bold hover:border-primary",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => removeScript(idx),
													className: "shrink-0 rounded-lg p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: script.mensagem,
											onChange: (e) => updateScript(idx, { mensagem: e.target.value }),
											rows: 4,
											placeholder: "Escreva aqui o script para WhatsApp...",
											className: "w-full rounded-lg bg-input border border-border px-3 py-2 text-sm leading-6 focus:border-primary focus:outline-none resize-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[0.65rem] text-muted-foreground",
												children: "Dica: use placeholders como [nome], [segmento] ou [dor principal]."
											})
										})
									]
								}, script.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => addScriptFromTemplate(),
											className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs font-bold hover:border-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Novo script"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => addScriptFromTemplate(GENERAL_WHATSAPP_TEMPLATES[0]),
											className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs font-bold hover:border-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Inserir modelo geral"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: applyDefaultScripts,
											className: "inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-2 text-xs font-bold hover:opacity-90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "h-3.5 w-3.5" }), " Gerar fluxo completo"]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center pt-2 border-t border-border/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: remove,
							className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Excluir"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: save,
							disabled: saving,
							className: "inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-2 text-xs font-bold hover:opacity-90 disabled:opacity-50",
							children: [
								saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3.5 w-3.5" }),
								" ",
								"Salvar"
							]
						})]
					})
				]
			})
		]
	});
}
function Chip({ icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-border bg-secondary/60 px-1.5 py-0.5 text-[0.65rem] font-semibold text-muted-foreground",
		children: [
			icon,
			" ",
			children
		]
	});
}
function FieldMini({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-1",
		children
	})] });
}
function createWhatsAppScript(script) {
	return {
		id: globalThis.crypto?.randomUUID?.() ?? `script-${Date.now()}-${Math.random().toString(16).slice(2)}`,
		...script
	};
}
function createEmptyWhatsAppScript() {
	return createWhatsAppScript({
		titulo: "Novo script",
		categoria: "geral",
		mensagem: ""
	});
}
async function copyToClipboard(text) {
	await navigator.clipboard.writeText(text);
}
export { ServicosPage as component };
