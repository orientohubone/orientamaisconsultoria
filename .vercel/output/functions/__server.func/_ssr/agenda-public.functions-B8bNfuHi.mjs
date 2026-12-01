import { t as createServerRpc } from "./createServerRpc-C38IRZii.mjs";
import { r as createServerFn } from "./server-BUAdFWds.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
// node_modules/.nitro/vite/services/ssr/assets/agenda-public.functions-B8bNfuHi.js
function createSupabaseAdminClient() {
	const SUPABASE_URL = process.env.SUPABASE_URL;
	const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
	if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
		const message = `Missing Supabase environment variable(s): ${[...!SUPABASE_URL ? ["SUPABASE_URL"] : [], ...!SUPABASE_SERVICE_ROLE_KEY ? ["SUPABASE_SERVICE_ROLE_KEY"] : []].join(", ")}. Connect Supabase in Lovable Cloud.`;
		console.error(`[Supabase] ${message}`);
		throw new Error(message);
	}
	return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: {
		storage: void 0,
		persistSession: false,
		autoRefreshToken: false
	} });
}
var _supabaseAdmin;
var supabaseAdmin = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabaseAdmin) _supabaseAdmin = createSupabaseAdminClient();
	return Reflect.get(_supabaseAdmin, prop, receiver);
} });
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
var getBookedSlots_createServerFn_handler = createServerRpc({
	id: "c6c79508ca8b2801396150865790983cbe01447998b94451cbc5f2ca948c513e",
	name: "getBookedSlots",
	filename: "src/lib/agenda-public.functions.ts"
}, (opts) => getBookedSlots.__executeServer(opts));
var getBookedSlots = createServerFn({ method: "GET" }).handler(getBookedSlots_createServerFn_handler, async () => {
	const startOfToday = /* @__PURE__ */ new Date();
	startOfToday.setHours(0, 0, 0, 0);
	const { data, error } = await supabaseAdmin.from("diagnostic_appointments").select("agendado_para").eq("status", "agendado").gte("agendado_para", startOfToday.toISOString());
	if (error) throw new Error("Não foi possível carregar os horários disponíveis.");
	return (data ?? []).map((row) => row.agendado_para);
});
var createPublicBooking_createServerFn_handler = createServerRpc({
	id: "67c2afc37d061c94cd16d62c5625b53614217ebd59724d06f1a13980922d461e",
	name: "createPublicBooking",
	filename: "src/lib/agenda-public.functions.ts"
}, (opts) => createPublicBooking.__executeServer(opts));
var createPublicBooking = createServerFn({ method: "POST" }).validator((input) => bookingSchema.parse(input)).handler(createPublicBooking_createServerFn_handler, async ({ data }) => {
	const scheduledDate = new Date(data.agendado_para);
	if (Number.isNaN(scheduledDate.getTime()) || scheduledDate.getTime() <= Date.now()) throw new Error("Escolha uma data e horário futuros.");
	const spParts = new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Sao_Paulo",
		weekday: "short",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false
	}).formatToParts(scheduledDate);
	const weekday = spParts.find((p) => p.type === "weekday")?.value;
	const hour = Number(spParts.find((p) => p.type === "hour")?.value ?? "0");
	const minute = Number(spParts.find((p) => p.type === "minute")?.value ?? "0");
	if (weekday === "Sat" || weekday === "Sun") throw new Error("Sábados e domingos estão disponíveis apenas mediante consulta prévia com o consultor.");
	const totalMinutes = hour * 60 + minute;
	if (totalMinutes < 540 || totalMinutes > 1320) throw new Error("Escolha um horário entre 09:00 e 22:00.");
	const { data: createdLead, error: leadError } = await supabaseAdmin.from("leads").insert({
		nome: data.nome,
		whatsapp: data.whatsapp,
		tipo_negocio: data.tipo_negocio || null,
		cnpj: data.cnpj || null,
		solucoes_prestadas: data.solucoes_prestadas || null,
		desafios_reais: data.desafios_reais || null,
		objetivos_organizacionais: data.objetivos_organizacionais || null,
		agendado_para: scheduledDate.toISOString(),
		stage: "diagnostico"
	}).select("id").single();
	if (leadError || !createdLead) throw new Error("Não foi possível salvar seu cadastro agora. Tente novamente.");
	const { error: appointmentError } = await supabaseAdmin.from("diagnostic_appointments").insert({
		lead_id: createdLead.id,
		nome: data.nome,
		empresa: data.tipo_negocio || null,
		whatsapp: data.whatsapp,
		agendado_para: scheduledDate.toISOString(),
		status: "agendado",
		observacoes: data.desafios_reais || null
	});
	if (appointmentError) {
		await supabaseAdmin.from("leads").delete().eq("id", createdLead.id);
		if (appointmentError.code === "23505") throw new Error("Este horário acabou de ser reservado. Escolha outro horário disponível.");
		throw new Error("Não foi possível confirmar o agendamento. Tente novamente.");
	}
	return {
		ok: true,
		agendado_para: scheduledDate.toISOString()
	};
});
export { createPublicBooking_createServerFn_handler, getBookedSlots_createServerFn_handler };
