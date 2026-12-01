import { o as __toESM } from "../_runtime.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { B as Clock3, J as ChevronDown, Q as CalendarDays, Y as Check, d as Save, m as Plus, o as Trash2, t as X } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-B1pZYDSU.mjs";
import { t as Calendar } from "./calendar-C81pZZM-.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-CrMOgv1O.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as CrmShell } from "./CrmShell-D8QU8bsZ.mjs";
// node_modules/.nitro/vite/services/ssr/assets/crm.agenda-BstlN_Ar.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS = {
	agendado: {
		label: "Agendado",
		className: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300"
	},
	realizado: {
		label: "Realizado",
		className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
	},
	cancelado: {
		label: "Cancelado",
		className: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
	}
};
var TIME_SLOTS = Array.from({ length: 27 }, (_, index) => {
	const minutes = 540 + index * 30;
	return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});
function emptyForm() {
	return {
		lead_id: "",
		data: void 0,
		horario: ""
	};
}
function AgendaDiagnosticos() {
	const [items, setItems] = (0, import_react.useState)([]);
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [showForm, setShowForm] = (0, import_react.useState)(false);
	const [timeOpen, setTimeOpen] = (0, import_react.useState)(false);
	const [statusOpenId, setStatusOpenId] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const reload = (0, import_react.useCallback)(async () => {
		setLoading(true);
		const { data, error: fetchError } = await supabase.from("diagnostic_appointments").select("*").order("agendado_para", { ascending: true });
		if (fetchError) setError(fetchError.message);
		else setItems(data ?? []);
		setLoading(false);
	}, []);
	(0, import_react.useEffect)(() => {
		reload();
	}, [reload]);
	(0, import_react.useEffect)(() => {
		supabase.from("leads").select("id, nome, whatsapp, tipo_negocio, desafios_reais").order("created_at", { ascending: false }).then(({ data, error: leadsError }) => {
			if (leadsError) setError(leadsError.message);
			else setLeads(data ?? []);
		});
	}, []);
	const upcoming = (0, import_react.useMemo)(() => items.filter((item) => item.status === "agendado" && new Date(item.agendado_para) >= /* @__PURE__ */ new Date()), [items]);
	const selectedLead = leads.find((lead) => lead.id === form.lead_id);
	const blockedSlots = (0, import_react.useMemo)(() => new Set(items.filter((item) => item.status === "agendado").map((item) => new Date(item.agendado_para).getTime())), [items]);
	const selectedDateIsFullyBooked = (0, import_react.useMemo)(() => {
		const selectedDate = form.data;
		if (!selectedDate) return false;
		return TIME_SLOTS.every((time) => {
			const [hours, minutes] = time.split(":").map(Number);
			const slot = new Date(selectedDate);
			slot.setHours(hours, minutes, 0, 0);
			return blockedSlots.has(slot.getTime());
		});
	}, [blockedSlots, form.data]);
	async function save(event) {
		event.preventDefault();
		if (!selectedLead || !form.data || !form.horario) return;
		const [hours, minutes] = form.horario.split(":").map(Number);
		const scheduledAt = new Date(form.data);
		scheduledAt.setHours(hours, minutes, 0, 0);
		if (blockedSlots.has(scheduledAt.getTime())) {
			setError("Este horário já está ocupado. Escolha outro horário disponível.");
			return;
		}
		setSaving(true);
		setError(null);
		const { error: insertError } = await supabase.from("diagnostic_appointments").insert({
			lead_id: selectedLead.id,
			nome: selectedLead.nome,
			empresa: selectedLead.tipo_negocio,
			whatsapp: selectedLead.whatsapp,
			agendado_para: scheduledAt.toISOString(),
			observacoes: selectedLead.desafios_reais
		});
		if (!insertError) await supabase.from("leads").update({ agendado_para: scheduledAt.toISOString() }).eq("id", selectedLead.id);
		setSaving(false);
		if (insertError) {
			setError(insertError.code === "23505" ? "Este horário acabou de ser reservado. Escolha outro horário disponível." : insertError.message);
			reload();
			return;
		}
		setForm(emptyForm());
		setShowForm(false);
		reload();
	}
	async function updateStatus(id, status) {
		const { error: updateError } = await supabase.from("diagnostic_appointments").update({ status }).eq("id", id);
		if (updateError) setError(updateError.message);
		else reload();
	}
	async function remove(id) {
		if (!confirm("Excluir este agendamento?")) return;
		const { error: deleteError } = await supabase.from("diagnostic_appointments").delete().eq("id", id);
		if (deleteError) setError(deleteError.message);
		else reload();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-border bg-card/70 p-5 md:p-6",
		style: { boxShadow: "var(--shadow-card)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }), " Agenda de diagnósticos"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 text-xl font-bold",
						children: "Acompanhe quem entrou no Orienta+"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							upcoming.length,
							" diagnóstico",
							upcoming.length === 1 ? "" : "s",
							" futuro",
							upcoming.length === 1 ? "" : "s",
							" agendado",
							upcoming.length === 1 ? "" : "s",
							"."
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setShowForm((value) => !value),
					className: "inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground hover:opacity-90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Novo agendamento"]
				})]
			}),
			showForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "mt-5 grid gap-3 border-t border-border pt-5 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						required: true,
						value: form.lead_id,
						onChange: (e) => setForm({
							...form,
							lead_id: e.target.value
						}),
						className: "rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Selecione um cliente do funil *"
						}), leads.map((lead) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: lead.id,
							children: [lead.nome, lead.tipo_negocio ? ` · ${lead.tipo_negocio}` : ""]
						}, lead.id))]
					}),
					selectedLead && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-primary/20 bg-primary/5 px-3 py-3 text-xs leading-5 md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-primary",
							children: "Dados trazidos do funil"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 text-muted-foreground",
							children: [
								selectedLead.whatsapp,
								selectedLead.tipo_negocio ? ` · ${selectedLead.tipo_negocio}` : "",
								selectedLead.desafios_reais ? ` · Desafio: ${selectedLead.desafios_reais}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
						open: timeOpen,
						onOpenChange: setTimeOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-left text-sm hover:border-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-primary" }), form.data ? form.data.toLocaleDateString("pt-BR", {
									weekday: "short",
									day: "2-digit",
									month: "long"
								}) : "Escolha a data *"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
							className: "w-auto p-0",
							align: "start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								mode: "single",
								selected: form.data,
								onSelect: (data) => setForm({
									...form,
									data,
									horario: ""
								}),
								disabled: (date) => {
									if (date < new Date((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0))) return true;
									return TIME_SLOTS.every((time) => {
										const [hours, minutes] = time.split(":").map(Number);
										const slot = new Date(date);
										slot.setHours(hours, minutes, 0, 0);
										return blockedSlots.has(slot.getTime());
									});
								},
								initialFocus: true
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex items-center gap-2 rounded-lg border border-border bg-card/70 px-3 py-2 text-left text-sm transition hover:border-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-4 w-4 text-primary" }), form.horario || "Escolha o horário *"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
						className: "w-72 border-border bg-card p-3",
						align: "start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: selectedDateIsFullyBooked ? "Não há horários disponíveis nesta data" : "Horários disponíveis"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5",
							children: TIME_SLOTS.map((time) => {
								const [hours, minutes] = time.split(":").map(Number);
								const slot = form.data ? new Date(form.data) : null;
								slot?.setHours(hours, minutes, 0, 0);
								const isBlocked = !slot || blockedSlots.has(slot.getTime());
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isBlocked,
									onClick: () => {
										setForm({
											...form,
											horario: time
										});
										setTimeOpen(false);
									},
									className: `rounded-md px-2 py-1.5 text-xs font-bold transition ${isBlocked ? "cursor-not-allowed bg-muted text-muted-foreground line-through opacity-60" : form.horario === time ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-foreground hover:bg-primary/15 hover:text-primary"}`,
									children: time
								}, time);
							})
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2 md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowForm(false),
							className: "rounded-lg border border-border px-3 py-2 text-xs font-bold hover:border-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 inline h-3.5 w-3.5" }), " Cancelar"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							disabled: saving,
							className: "rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground disabled:opacity-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1 inline h-3.5 w-3.5" }),
								" ",
								saving ? "Salvando..." : "Salvar agendamento"
							]
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 space-y-2",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-4 text-sm text-muted-foreground",
					children: "Carregando agenda..."
				}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground",
					children: "Nenhum diagnóstico agendado ainda."
				}) : items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 rounded-xl border border-border/70 bg-background/45 p-4 md:flex-row md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-bold",
								children: [item.nome, item.empresa ? ` · ${item.empresa}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [new Date(item.agendado_para).toLocaleString("pt-BR", {
									dateStyle: "short",
									timeStyle: "short"
								}), item.whatsapp ? ` · ${item.whatsapp}` : ""]
							}),
							item.observacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: item.observacoes
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
							open: statusOpenId === item.id,
							onOpenChange: (open) => setStatusOpenId(open ? item.id : null),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition hover:brightness-95 ${STATUS[item.status].className}`,
									children: [
										STATUS[item.status].label,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3 w-3" })
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
								className: "w-40 border-border bg-card p-1.5",
								align: "end",
								children: Object.keys(STATUS).map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setStatusOpenId(null);
										updateStatus(item.id, status);
									},
									className: `flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-bold transition hover:bg-secondary ${STATUS[status].className}`,
									children: [STATUS[status].label, item.status === status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" })]
								}, status))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => remove(item.id),
							title: "Excluir agendamento",
							className: "rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						})]
					})]
				}, item.id))
			})
		]
	});
}
function AgendaPage() {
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
		title: "Agenda de diagnósticos",
		subtitle: "Acompanhe os empreendedores que entraram no Orienta+.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-5xl px-6 py-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgendaDiagnosticos, {})
		})
	});
}
export { AgendaPage as component };
