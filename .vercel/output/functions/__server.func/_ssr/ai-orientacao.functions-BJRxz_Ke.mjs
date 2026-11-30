import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./server-h6jIxjjr.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DVrQTd2l.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ai-orientacao.functions-BJRxz_Ke.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var GEMINI_GATEWAY = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
var MODELS = [
	"gemini-3.8-flash",
	"gemini-3-flash-preview",
	"gemini-2.5-flash"
];
var RetryableAIError = class extends Error {
	constructor(message) {
		super(message);
	}
};
async function requestAI(key, model, body) {
	const res = await fetch(GEMINI_GATEWAY, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${key}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			model,
			...body
		})
	});
	if (res.status === 401 || res.status === 403) throw new Error("Gemini rejeitou a chave de API.");
	if (res.status === 429) throw new RetryableAIError("Limite de uso da IA do Gemini atingido. Tente em instantes.");
	if (res.status >= 500 || res.status === 404) throw new RetryableAIError(res.status === 503 ? "Modelo do Gemini temporariamente sobrecarregado (503). Tente novamente em instantes." : `Erro da IA (Gemini ${model}): ${res.status} ${await res.text()}`);
	if (!res.ok) throw new Error(`Erro da IA (Gemini): ${res.status} ${await res.text()}`);
	return res.json();
}
async function callAI(body) {
	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) throw new Error("Configure GEMINI_API_KEY para usar a IA.");
	let lastError;
	for (const model of MODELS) for (let attempt = 0; attempt < 2; attempt++) try {
		return await requestAI(apiKey, model, body);
	} catch (error) {
		lastError = error;
		if (!(error instanceof RetryableAIError)) throw error;
		console.warn(`[AI] ${model} falhou (tentativa ${attempt + 1})`, error.message);
		if (attempt === 0) await new Promise((r) => setTimeout(r, 1e3));
	}
	throw lastError instanceof Error ? lastError : /* @__PURE__ */ new Error("Não foi possível consultar a IA do Gemini no momento.");
}
function ctx(l) {
	return `Cliente: ${l.nome}
Tipo de negócio: ${l.tipo_negocio ?? "—"}
CNPJ: ${l.cnpj ?? "—"}
Soluções prestadas: ${l.solucoes_prestadas ?? "—"}
Desafios reais (informados): ${l.desafios_reais ?? "—"}
Objetivos organizacionais: ${l.objetivos_organizacionais ?? "—"}
Anotações internas do consultor: ${l.anotacoes ?? "—"}`;
}
function extractToolArgs(json, fnName) {
	const msg = json?.choices?.[0]?.message;
	const raw = (msg?.tool_calls?.find((c) => c?.function?.name === fnName) ?? msg?.tool_calls?.[0])?.function?.arguments;
	if (raw) try {
		return JSON.parse(raw);
	} catch {
		console.warn("[AI] argumentos inválidos", raw?.slice(0, 500));
	}
	const content = typeof msg?.content === "string" ? msg.content : void 0;
	if (content) {
		const match = content.match(/\{[\s\S]*\}/);
		if (match) try {
			return JSON.parse(match[0]);
		} catch {}
	}
	const finish = json?.choices?.[0]?.finish_reason;
	console.error("[AI] resposta sem tool call", JSON.stringify(json)?.slice(0, 1e3));
	throw new Error(finish === "length" ? "A IA excedeu o limite de resposta. Reduza o texto do diagnóstico e tente novamente." : "A IA não retornou uma resposta estruturada. Tente novamente em instantes.");
}
async function callAIStructured(body, fnName) {
	let lastError;
	for (let attempt = 0; attempt < 2; attempt++) try {
		return extractToolArgs(await callAI(body), fnName);
	} catch (error) {
		lastError = error;
		console.warn(`[AI] tentativa ${attempt + 1} falhou para ${fnName}`, error);
	}
	throw lastError instanceof Error ? lastError : /* @__PURE__ */ new Error("Falha ao consultar a IA.");
}
async function loadLead(supabase, leadId) {
	const { data, error } = await supabase.from("leads").select("*").eq("id", leadId).single();
	if (error || !data) throw new Error("Cliente não encontrado");
	return data;
}
var enrichDiagnostico_createServerFn_handler = createServerRpc({
	id: "b13e953d6673a1474eb69bf0d379a5ee7b27d13df9aafc36548936d127621dd5",
	name: "enrichDiagnostico",
	filename: "src/lib/ai-orientacao.functions.ts"
}, (opts) => enrichDiagnostico.__executeServer(opts));
var enrichDiagnostico = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((i) => objectType({ leadId: stringType().uuid() }).parse(i)).handler(enrichDiagnostico_createServerFn_handler, async ({ data, context }) => {
	const lead = await loadLead(context.supabase, data.leadId);
	const content = (await callAI({ messages: [{
		role: "system",
		content: "Você é um consultor sênior da OrientoHub. Sintetize um DIAGNÓSTICO claro, estruturado em tópicos (markdown), conectando os dados do formulário às anotações do consultor. Destaque: contexto do negócio, dores principais, causas-raiz prováveis, pontos fortes e riscos. Tom profissional, direto, em PT-BR."
	}, {
		role: "user",
		content: ctx(lead)
	}] })).choices?.[0]?.message?.content ?? "";
	const { error } = await context.supabase.from("leads").update({
		diagnostico_ai: content,
		stage: "diagnostico"
	}).eq("id", lead.id);
	if (error) throw new Error(error.message);
	return { diagnostico_ai: content };
});
var generateAnalise_createServerFn_handler = createServerRpc({
	id: "1f09c2d87a98e98865ed585a8969dfe4752ba9b63f5bed110bdbfbb1cd83388a",
	name: "generateAnalise",
	filename: "src/lib/ai-orientacao.functions.ts"
}, (opts) => generateAnalise.__executeServer(opts));
var generateAnalise = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((i) => objectType({ leadId: stringType().uuid() }).parse(i)).handler(generateAnalise_createServerFn_handler, async ({ data, context }) => {
	const lead = await loadLead(context.supabase, data.leadId);
	if (!lead.diagnostico_ai) throw new Error("Gere o diagnóstico antes da análise.");
	const parsed = await callAIStructured({
		messages: [{
			role: "system",
			content: "Você é estrategista da OrientoHub. Com base no diagnóstico, produza uma ANÁLISE detalhada (markdown) e identifique de 4 a 7 OPORTUNIDADES acionáveis (posicionamento, marketing, gestão, vendas, processos). Use a ferramenta entregar_analise."
		}, {
			role: "user",
			content: `${ctx(lead)}\n\nDIAGNÓSTICO:\n${lead.diagnostico_ai}`
		}],
		tools: [{
			type: "function",
			function: {
				name: "entregar_analise",
				description: "Entrega a análise e a lista de oportunidades.",
				parameters: {
					type: "object",
					properties: {
						analise: {
							type: "string",
							description: "Análise detalhada em markdown"
						},
						oportunidades: {
							type: "array",
							items: {
								type: "object",
								properties: {
									titulo: { type: "string" },
									descricao: { type: "string" },
									impacto: {
										type: "string",
										enum: [
											"alto",
											"medio",
											"baixo"
										]
									}
								},
								required: [
									"titulo",
									"descricao",
									"impacto"
								],
								additionalProperties: false
							}
						}
					},
					required: ["analise", "oportunidades"],
					additionalProperties: false
				}
			}
		}],
		tool_choice: {
			type: "function",
			function: { name: "entregar_analise" }
		}
	}, "entregar_analise");
	const oportunidades = (parsed.oportunidades ?? []).map((o) => ({
		...o,
		selecionada: true
	}));
	const { error } = await context.supabase.from("leads").update({
		analise_ai: parsed.analise,
		oportunidades,
		stage: "analise"
	}).eq("id", lead.id);
	if (error) throw new Error(error.message);
	return {
		analise_ai: parsed.analise,
		oportunidades
	};
});
var generatePlano_createServerFn_handler = createServerRpc({
	id: "4430b43f8e2654a04528d2e7ae51e57a695fdd138a67de0aebcd84960e57fde4",
	name: "generatePlano",
	filename: "src/lib/ai-orientacao.functions.ts"
}, (opts) => generatePlano.__executeServer(opts));
var generatePlano = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((i) => objectType({ leadId: stringType().uuid() }).parse(i)).handler(generatePlano_createServerFn_handler, async ({ data, context }) => {
	const lead = await loadLead(context.supabase, data.leadId);
	const selecionadas = (lead.oportunidades ?? []).filter((o) => o.selecionada);
	if (selecionadas.length === 0) throw new Error("Selecione pelo menos uma oportunidade.");
	const parsed = await callAIStructured({
		messages: [{
			role: "system",
			content: "Você é o head de execução da OrientoHub. A partir das oportunidades selecionadas, construa um PLANO DE AÇÃO personalizado, com ações claras, objetivas, sequenciais e mensuráveis. Use a ferramenta entregar_plano.\n\nSe ainda não houver um mapeamento claro de soluções prestadas, recursos ou oferta do cliente, comece o plano com uma frente de DISCOVERY para fechar essa lacuna antes de propor execução. Se o mapeamento já existir, siga direto para a priorização das ações."
		}, {
			role: "user",
			content: `${ctx(lead)}\n\nDIAGNÓSTICO:\n${lead.diagnostico_ai}\n\nANÁLISE:\n${lead.analise_ai}\n\nOPORTUNIDADES SELECIONADAS:\n${selecionadas.map((o, i) => `${i + 1}. ${o.titulo} — ${o.descricao} (impacto ${o.impacto})`).join("\n")}`
		}],
		tools: [{
			type: "function",
			function: {
				name: "entregar_plano",
				description: "Entrega o plano de ações personalizado.",
				parameters: {
					type: "object",
					properties: { acoes: {
						type: "array",
						items: {
							type: "object",
							properties: {
								titulo: { type: "string" },
								descricao: {
									type: "string",
									description: "O que fazer, como fazer, resultado esperado"
								},
								prazo: {
									type: "string",
									description: "Ex: 7 dias, 15 dias, 30 dias"
								},
								responsavel: {
									type: "string",
									description: "Ex: Empreendedor, Time de marketing"
								},
								prioridade: {
									type: "string",
									enum: [
										"alta",
										"media",
										"baixa"
									]
								}
							},
							required: [
								"titulo",
								"descricao",
								"prazo",
								"responsavel",
								"prioridade"
							],
							additionalProperties: false
						}
					} },
					required: ["acoes"],
					additionalProperties: false
				}
			}
		}],
		tool_choice: {
			type: "function",
			function: { name: "entregar_plano" }
		}
	}, "entregar_plano");
	const { error } = await context.supabase.from("leads").update({
		plano_acoes: parsed.acoes,
		stage: "estrategia"
	}).eq("id", lead.id);
	if (error) throw new Error(error.message);
	return { plano_acoes: parsed.acoes };
});
var suggestMetricas_createServerFn_handler = createServerRpc({
	id: "cc209f9a203d973b7de45214e5756daa2e64cc34121f1327d3e48e03cb1a2c03",
	name: "suggestMetricas",
	filename: "src/lib/ai-orientacao.functions.ts"
}, (opts) => suggestMetricas.__executeServer(opts));
var suggestMetricas = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator((i) => objectType({ leadId: stringType().uuid() }).parse(i)).handler(suggestMetricas_createServerFn_handler, async ({ data, context }) => {
	const lead = await loadLead(context.supabase, data.leadId);
	const parsed = await callAIStructured({
		messages: [{
			role: "system",
			content: "Você é analista de performance da OrientoHub. Liste de 4 a 6 MÉTRICAS-CHAVE para acompanhar a execução do plano. Cada uma com nome, unidade, frequência de medição e meta sugerida. Use a ferramenta entregar_metricas."
		}, {
			role: "user",
			content: `${ctx(lead)}\n\nPLANO:\n${JSON.stringify(lead.plano_acoes, null, 2)}`
		}],
		tools: [{
			type: "function",
			function: {
				name: "entregar_metricas",
				parameters: {
					type: "object",
					properties: { metricas: {
						type: "array",
						items: {
							type: "object",
							properties: {
								nome: { type: "string" },
								unidade: { type: "string" },
								frequencia: { type: "string" },
								meta: { type: "string" },
								valor_atual: { type: "string" }
							},
							required: [
								"nome",
								"unidade",
								"frequencia",
								"meta",
								"valor_atual"
							],
							additionalProperties: false
						}
					} },
					required: ["metricas"],
					additionalProperties: false
				}
			}
		}],
		tool_choice: {
			type: "function",
			function: { name: "entregar_metricas" }
		}
	}, "entregar_metricas");
	const { error } = await context.supabase.from("leads").update({
		resultados_metricas: parsed.metricas,
		stage: "resultados"
	}).eq("id", lead.id);
	if (error) throw new Error(error.message);
	return { resultados_metricas: parsed.metricas };
});
export { enrichDiagnostico_createServerFn_handler, generateAnalise_createServerFn_handler, generatePlano_createServerFn_handler, suggestMetricas_createServerFn_handler };
