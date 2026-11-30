import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GEMINI_GATEWAY = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODELS = ["gemini-3.8-flash", "gemini-3-flash-preview", "gemini-2.5-flash"] as const;

type Lead = {
  id: string;
  nome: string;
  whatsapp: string;
  tipo_negocio: string | null;
  cnpj: string | null;
  solucoes_prestadas: string | null;
  desafios_reais: string | null;
  objetivos_organizacionais: string | null;
  anotacoes: string | null;
  diagnostico_ai: string | null;
  analise_ai: string | null;
  oportunidades: Array<{ titulo: string; descricao: string; impacto: string; selecionada?: boolean }>;
  plano_acoes: Array<{ titulo: string; descricao: string; prazo: string; responsavel: string; prioridade: string }>;
};

class RetryableAIError extends Error {
  constructor(message: string) {
    super(message);
  }
}

async function requestAI(key: string, model: string, body: Record<string, unknown>) {
  const res = await fetch(GEMINI_GATEWAY, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, ...body }),
  });
  if (res.status === 401 || res.status === 403) {
    throw new Error("Gemini rejeitou a chave de API.");
  }
  if (res.status === 429) {
    throw new RetryableAIError("Limite de uso da IA do Gemini atingido. Tente em instantes.");
  }
  if (res.status >= 500 || res.status === 404) {
    throw new RetryableAIError(
      res.status === 503
        ? "Modelo do Gemini temporariamente sobrecarregado (503). Tente novamente em instantes."
        : `Erro da IA (Gemini ${model}): ${res.status} ${await res.text()}`,
    );
  }
  if (!res.ok) throw new Error(`Erro da IA (Gemini): ${res.status} ${await res.text()}`);
  return res.json();
}

async function callAI(body: Record<string, unknown>) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Configure GEMINI_API_KEY para usar a IA.");
  }

  let lastError: unknown;

  for (const model of MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await requestAI(apiKey, model, body);
      } catch (error) {
        lastError = error;
        if (!(error instanceof RetryableAIError)) throw error;
        console.warn(`[AI] ${model} falhou (tentativa ${attempt + 1})`, error.message);
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 1000));
        }
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Não foi possível consultar a IA do Gemini no momento.");
}

function ctx(l: Lead) {
  return `Cliente: ${l.nome}
Tipo de negócio: ${l.tipo_negocio ?? "—"}
CNPJ: ${l.cnpj ?? "—"}
Soluções prestadas: ${l.solucoes_prestadas ?? "—"}
Desafios reais (informados): ${l.desafios_reais ?? "—"}
Objetivos organizacionais: ${l.objetivos_organizacionais ?? "—"}
Anotações internas do consultor: ${l.anotacoes ?? "—"}`;
}

// Extrai os argumentos da tool call; se a IA responder em texto, tenta ler o JSON do conteúdo.
function extractToolArgs(json: any, fnName: string): any {
  const msg = json?.choices?.[0]?.message;
  const call = msg?.tool_calls?.find((c: any) => c?.function?.name === fnName) ?? msg?.tool_calls?.[0];
  const raw: string | undefined = call?.function?.arguments;
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      console.warn("[AI] argumentos inválidos", raw?.slice(0, 500));
    }
  }
  const content: string | undefined = typeof msg?.content === "string" ? msg.content : undefined;
  if (content) {
    const match = content.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        /* ignora */
      }
    }
  }
  const finish = json?.choices?.[0]?.finish_reason;
  console.error("[AI] resposta sem tool call", JSON.stringify(json)?.slice(0, 1000));
  throw new Error(
    finish === "length"
      ? "A IA excedeu o limite de resposta. Reduza o texto do diagnóstico e tente novamente."
      : "A IA não retornou uma resposta estruturada. Tente novamente em instantes.",
  );
}

async function callAIStructured(body: Record<string, unknown>, fnName: string) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return extractToolArgs(await callAI(body), fnName);
    } catch (error) {
      lastError = error;
      console.warn(`[AI] tentativa ${attempt + 1} falhou para ${fnName}`, error);
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Falha ao consultar a IA.");
}

async function loadLead(supabase: any, leadId: string): Promise<Lead> {
  const { data, error } = await supabase.from("leads").select("*").eq("id", leadId).single();
  if (error || !data) throw new Error("Cliente não encontrado");
  return data as Lead;
}

// 1. Enriquecer diagnóstico
export const enrichDiagnostico = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i: { leadId: string }) => z.object({ leadId: z.string().uuid() }).parse(i))
  .handler(async ({ data, context }) => {
    const lead = await loadLead(context.supabase, data.leadId);
    const json = await callAI({
      messages: [
        {
          role: "system",
          content:
            "Você é um consultor sênior da OrientoHub. Sintetize um DIAGNÓSTICO claro, estruturado em tópicos (markdown), conectando os dados do formulário às anotações do consultor. Destaque: contexto do negócio, dores principais, causas-raiz prováveis, pontos fortes e riscos. Tom profissional, direto, em PT-BR.",
        },
        { role: "user", content: ctx(lead) },
      ],
    });
    const content: string = json.choices?.[0]?.message?.content ?? "";
    const { error } = await context.supabase
      .from("leads")
      .update({ diagnostico_ai: content, stage: "diagnostico" })
      .eq("id", lead.id);
    if (error) throw new Error(error.message);
    return { diagnostico_ai: content };
  });

// 2. Gerar análise + oportunidades
export const generateAnalise = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i: { leadId: string }) => z.object({ leadId: z.string().uuid() }).parse(i))
  .handler(async ({ data, context }) => {
    const lead = await loadLead(context.supabase, data.leadId);
    if (!lead.diagnostico_ai) throw new Error("Gere o diagnóstico antes da análise.");
    const parsed = await callAIStructured({
      messages: [
        {
          role: "system",
          content:
            "Você é estrategista da OrientoHub. Com base no diagnóstico, produza uma ANÁLISE detalhada (markdown) e identifique de 4 a 7 OPORTUNIDADES acionáveis (posicionamento, marketing, gestão, vendas, processos). Use a ferramenta entregar_analise.",
        },
        {
          role: "user",
          content: `${ctx(lead)}\n\nDIAGNÓSTICO:\n${lead.diagnostico_ai}`,
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "entregar_analise",
            description: "Entrega a análise e a lista de oportunidades.",
            parameters: {
              type: "object",
              properties: {
                analise: { type: "string", description: "Análise detalhada em markdown" },
                oportunidades: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      titulo: { type: "string" },
                      descricao: { type: "string" },
                      impacto: { type: "string", enum: ["alto", "medio", "baixo"] },
                    },
                    required: ["titulo", "descricao", "impacto"],
                    additionalProperties: false,
                  },
                },
              },
              required: ["analise", "oportunidades"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "entregar_analise" } },
    }, "entregar_analise");
    const oportunidades = (parsed.oportunidades ?? []).map((o: any) => ({ ...o, selecionada: true }));
    const { error } = await context.supabase
      .from("leads")
      .update({ analise_ai: parsed.analise, oportunidades, stage: "analise" })
      .eq("id", lead.id);
    if (error) throw new Error(error.message);
    return { analise_ai: parsed.analise, oportunidades };
  });

// 3. Gerar plano de ações a partir das oportunidades selecionadas
export const generatePlano = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i: { leadId: string }) => z.object({ leadId: z.string().uuid() }).parse(i))
  .handler(async ({ data, context }) => {
    const lead = await loadLead(context.supabase, data.leadId);
    const selecionadas = (lead.oportunidades ?? []).filter((o) => o.selecionada);
    if (selecionadas.length === 0) throw new Error("Selecione pelo menos uma oportunidade.");
    const parsed = await callAIStructured({
      messages: [
        {
          role: "system",
          content:
            "Você é o head de execução da OrientoHub. A partir das oportunidades selecionadas, construa um PLANO DE AÇÃO personalizado, com ações claras, objetivas, sequenciais e mensuráveis. Use a ferramenta entregar_plano.\n\nSe ainda não houver um mapeamento claro de soluções prestadas, recursos ou oferta do cliente, comece o plano com uma frente de DISCOVERY para fechar essa lacuna antes de propor execução. Se o mapeamento já existir, siga direto para a priorização das ações.",
        },
        {
          role: "user",
          content: `${ctx(lead)}\n\nDIAGNÓSTICO:\n${lead.diagnostico_ai}\n\nANÁLISE:\n${lead.analise_ai}\n\nOPORTUNIDADES SELECIONADAS:\n${selecionadas
            .map((o, i) => `${i + 1}. ${o.titulo} — ${o.descricao} (impacto ${o.impacto})`)
            .join("\n")}`,
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "entregar_plano",
            description: "Entrega o plano de ações personalizado.",
            parameters: {
              type: "object",
              properties: {
                acoes: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      titulo: { type: "string" },
                      descricao: { type: "string", description: "O que fazer, como fazer, resultado esperado" },
                      prazo: { type: "string", description: "Ex: 7 dias, 15 dias, 30 dias" },
                      responsavel: { type: "string", description: "Ex: Empreendedor, Time de marketing" },
                      prioridade: { type: "string", enum: ["alta", "media", "baixa"] },
                    },
                    required: ["titulo", "descricao", "prazo", "responsavel", "prioridade"],
                    additionalProperties: false,
                  },
                },
              },
              required: ["acoes"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "entregar_plano" } },
    }, "entregar_plano");
    const { error } = await context.supabase
      .from("leads")
      .update({ plano_acoes: parsed.acoes, stage: "estrategia" })
      .eq("id", lead.id);
    if (error) throw new Error(error.message);
    return { plano_acoes: parsed.acoes };
  });

// 4. Sugerir métricas para acompanhamento
export const suggestMetricas = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i: { leadId: string }) => z.object({ leadId: z.string().uuid() }).parse(i))
  .handler(async ({ data, context }) => {
    const lead = await loadLead(context.supabase, data.leadId);
    const parsed = await callAIStructured({
      messages: [
        {
          role: "system",
          content:
            "Você é analista de performance da OrientoHub. Liste de 4 a 6 MÉTRICAS-CHAVE para acompanhar a execução do plano. Cada uma com nome, unidade, frequência de medição e meta sugerida. Use a ferramenta entregar_metricas.",
        },
        {
          role: "user",
          content: `${ctx(lead)}\n\nPLANO:\n${JSON.stringify(lead.plano_acoes, null, 2)}`,
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "entregar_metricas",
            parameters: {
              type: "object",
              properties: {
                metricas: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      nome: { type: "string" },
                      unidade: { type: "string" },
                      frequencia: { type: "string" },
                      meta: { type: "string" },
                      valor_atual: { type: "string" },
                    },
                    required: ["nome", "unidade", "frequencia", "meta", "valor_atual"],
                    additionalProperties: false,
                  },
                },
              },
              required: ["metricas"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "entregar_metricas" } },
    }, "entregar_metricas");
    const { error } = await context.supabase
      .from("leads")
      .update({ resultados_metricas: parsed.metricas, stage: "resultados" })
      .eq("id", lead.id);
    if (error) throw new Error(error.message);
    return { resultados_metricas: parsed.metricas };
  });
