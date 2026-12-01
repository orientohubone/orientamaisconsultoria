import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const bookingSchema = z.object({
  nome: z.string().trim().min(1, "Informe seu nome.").max(200),
  whatsapp: z.string().trim().min(5, "Informe seu WhatsApp.").max(30),
  tipo_negocio: z.string().trim().max(200).optional().nullable(),
  cnpj: z.string().trim().max(40).optional().nullable(),
  solucoes_prestadas: z.string().trim().max(2000).optional().nullable(),
  desafios_reais: z.string().trim().max(2000).optional().nullable(),
  objetivos_organizacionais: z.string().trim().max(2000).optional().nullable(),
  agendado_para: z.string().datetime({ message: "Escolha uma data e horário válidos." }),
});

export const getBookedSlots = createServerFn({ method: "GET" }).handler(async () => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const { data, error } = await supabaseAdmin
    .from("diagnostic_appointments")
    .select("agendado_para")
    .eq("status", "agendado")
    .gte("agendado_para", startOfToday.toISOString());

  if (error) {
    throw new Error("Não foi possível carregar os horários disponíveis.");
  }

  return (data ?? []).map((row) => row.agendado_para);
});

export const createPublicBooking = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof bookingSchema>) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const scheduledDate = new Date(data.agendado_para);
    if (Number.isNaN(scheduledDate.getTime()) || scheduledDate.getTime() <= Date.now()) {
      throw new Error("Escolha uma data e horário futuros.");
    }

    // Valida dia útil e horário (09:00 às 22:00) no fuso de Brasília
    const spParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(scheduledDate);

    const weekday = spParts.find((p) => p.type === "weekday")?.value;
    const hour = Number(spParts.find((p) => p.type === "hour")?.value ?? "0");
    const minute = Number(spParts.find((p) => p.type === "minute")?.value ?? "0");

    if (weekday === "Sat" || weekday === "Sun") {
      throw new Error("Sábados e domingos estão disponíveis apenas mediante consulta prévia com o consultor.");
    }

    const totalMinutes = hour * 60 + minute;
    if (totalMinutes < 9 * 60 || totalMinutes > 22 * 60) {
      throw new Error("Escolha um horário entre 09:00 e 22:00.");
    }

    const { data: createdLead, error: leadError } = await supabaseAdmin
      .from("leads")
      .insert({
        nome: data.nome,
        whatsapp: data.whatsapp,
        tipo_negocio: data.tipo_negocio || null,
        cnpj: data.cnpj || null,
        solucoes_prestadas: data.solucoes_prestadas || null,
        desafios_reais: data.desafios_reais || null,
        objetivos_organizacionais: data.objetivos_organizacionais || null,
        agendado_para: scheduledDate.toISOString(),
        stage: "diagnostico",
      })
      .select("id")
      .single();

    if (leadError || !createdLead) {
      throw new Error("Não foi possível salvar seu cadastro agora. Tente novamente.");
    }

    const { error: appointmentError } = await supabaseAdmin
      .from("diagnostic_appointments")
      .insert({
        lead_id: createdLead.id,
        nome: data.nome,
        empresa: data.tipo_negocio || null,
        whatsapp: data.whatsapp,
        agendado_para: scheduledDate.toISOString(),
        status: "agendado",
        observacoes: data.desafios_reais || null,
      });

    if (appointmentError) {
      // Rollback do lead se o horário acabou de ser reservado por outro interessado
      await supabaseAdmin.from("leads").delete().eq("id", createdLead.id);
      if (appointmentError.code === "23505") {
        throw new Error("Este horário acabou de ser reservado. Escolha outro horário disponível.");
      }
      throw new Error("Não foi possível confirmar o agendamento. Tente novamente.");
    }

    return { ok: true, agendado_para: scheduledDate.toISOString() };
  });
