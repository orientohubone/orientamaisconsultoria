-- ============================================================================
-- Orientamais Consultoria — Full Schema Migration for Direct Supabase
-- ============================================================================
-- Consolidates all Lovable Cloud migrations + schema from types.ts
-- (including services_catalog, lead_proposals, proposal_items, enums,
-- triggers, RLS policies, realtime config, and initial seed).
-- Safe to run on a fresh Supabase project via SQL Editor.
-- ============================================================================

-- 1. ENUMS
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'member');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.lead_stage AS ENUM (
    'diagnostico',
    'analise',
    'estrategia',
    'execucao',
    'resultados'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.payment_method AS ENUM (
    'a_vista',
    'parcelado',
    'recorrente_mensal',
    'recorrente_anual',
    'permuta',
    'outro'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.proposal_status AS ENUM (
    'rascunho',
    'enviada',
    'aceita',
    'recusada'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.proposal_item_status AS ENUM (
    'proposto',
    'aprovado',
    'em_execucao',
    'entregue',
    'cancelado'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 2. TRIGGER HELPER (updated_at)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;

-- 3. USER ROLES & TEAM HELPERS
CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION public.is_team_member(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id
  )
$$;

GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_team_member(UUID) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_team_member(UUID) FROM PUBLIC, anon;

DROP POLICY IF EXISTS "Users can read their own roles" ON public.user_roles;
CREATE POLICY "Users can read their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Auto-assign 'admin' to the first user, 'member' to subsequent users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_count INT;
BEGIN
  SELECT COUNT(*) INTO user_count FROM public.user_roles;
  IF user_count = 0 THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'member');
  END IF;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. LEADS
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  tipo_negocio TEXT,
  cnpj TEXT,
  solucoes_prestadas TEXT,
  desafios_reais TEXT,
  objetivos_organizacionais TEXT,
  anotacoes TEXT,
  stage public.lead_stage NOT NULL DEFAULT 'diagnostico',
  diagnostico_ai TEXT,
  analise_ai TEXT,
  oportunidades JSONB NOT NULL DEFAULT '[]'::jsonb,
  plano_acoes JSONB NOT NULL DEFAULT '[]'::jsonb,
  execucao_notas TEXT,
  resultados_metricas JSONB NOT NULL DEFAULT '[]'::jsonb,
  resultados_notas TEXT,
  agendado_para TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_agendado_para_idx ON public.leads (agendado_para);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT INSERT ON public.leads TO anon;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert leads via landing form" ON public.leads;
CREATE POLICY "Public can insert leads via landing form"
ON public.leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(nome)) BETWEEN 1 AND 200
  AND length(trim(whatsapp)) BETWEEN 5 AND 30
);

DROP POLICY IF EXISTS "Team can view leads" ON public.leads;
CREATE POLICY "Team can view leads"
ON public.leads FOR SELECT
TO authenticated
USING (public.is_team_member(auth.uid()));

DROP POLICY IF EXISTS "Team can update leads" ON public.leads;
CREATE POLICY "Team can update leads"
ON public.leads FOR UPDATE
TO authenticated
USING (public.is_team_member(auth.uid()))
WITH CHECK (public.is_team_member(auth.uid()));

DROP POLICY IF EXISTS "Team can delete leads" ON public.leads;
CREATE POLICY "Team can delete leads"
ON public.leads FOR DELETE
TO authenticated
USING (public.is_team_member(auth.uid()));

DROP TRIGGER IF EXISTS leads_set_updated_at ON public.leads;
CREATE TRIGGER leads_set_updated_at
BEFORE UPDATE ON public.leads
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. SERVICES CATALOG
CREATE TABLE IF NOT EXISTS public.services_catalog (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  descricao TEXT,
  valor_padrao NUMERIC,
  prazo_dias INTEGER,
  entregaveis JSONB NOT NULL DEFAULT '[]'::jsonb,
  scripts_whatsapp JSONB NOT NULL DEFAULT '[]'::jsonb,
  forma_pagamento_padrao public.payment_method,
  parcelas_padrao INTEGER,
  ativo BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.services_catalog TO authenticated;
GRANT ALL ON public.services_catalog TO service_role;

ALTER TABLE public.services_catalog ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Team can manage services catalog" ON public.services_catalog;
CREATE POLICY "Team can manage services catalog"
ON public.services_catalog FOR ALL
TO authenticated
USING (public.is_team_member(auth.uid()))
WITH CHECK (public.is_team_member(auth.uid()));

DROP TRIGGER IF EXISTS services_catalog_set_updated_at ON public.services_catalog;
CREATE TRIGGER services_catalog_set_updated_at
BEFORE UPDATE ON public.services_catalog
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. LEAD PROPOSALS
CREATE TABLE IF NOT EXISTS public.lead_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL DEFAULT '',
  status public.proposal_status NOT NULL DEFAULT 'rascunho',
  valor_total NUMERIC NOT NULL DEFAULT 0,
  observacoes TEXT,
  sent_at TIMESTAMPTZ,
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS lead_proposals_lead_id_idx ON public.lead_proposals (lead_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.lead_proposals TO authenticated;
GRANT ALL ON public.lead_proposals TO service_role;

ALTER TABLE public.lead_proposals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Team can manage lead proposals" ON public.lead_proposals;
CREATE POLICY "Team can manage lead proposals"
ON public.lead_proposals FOR ALL
TO authenticated
USING (public.is_team_member(auth.uid()))
WITH CHECK (public.is_team_member(auth.uid()));

DROP TRIGGER IF EXISTS lead_proposals_set_updated_at ON public.lead_proposals;
CREATE TRIGGER lead_proposals_set_updated_at
BEFORE UPDATE ON public.lead_proposals
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. PROPOSAL ITEMS
CREATE TABLE IF NOT EXISTS public.proposal_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id UUID NOT NULL REFERENCES public.lead_proposals(id) ON DELETE CASCADE,
  service_catalog_id UUID REFERENCES public.services_catalog(id) ON DELETE SET NULL,
  nome TEXT NOT NULL,
  descricao TEXT,
  valor NUMERIC NOT NULL DEFAULT 0,
  prazo_dias INTEGER,
  entregaveis JSONB NOT NULL DEFAULT '[]'::jsonb,
  forma_pagamento public.payment_method,
  parcelas INTEGER,
  ordem INTEGER NOT NULL DEFAULT 0,
  status public.proposal_item_status NOT NULL DEFAULT 'proposto',
  data_inicio TIMESTAMPTZ,
  data_entrega_prevista TIMESTAMPTZ,
  data_entrega_real TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS proposal_items_proposal_id_idx ON public.proposal_items (proposal_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.proposal_items TO authenticated;
GRANT ALL ON public.proposal_items TO service_role;

ALTER TABLE public.proposal_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Team can manage proposal items" ON public.proposal_items;
CREATE POLICY "Team can manage proposal items"
ON public.proposal_items FOR ALL
TO authenticated
USING (public.is_team_member(auth.uid()))
WITH CHECK (public.is_team_member(auth.uid()));

DROP TRIGGER IF EXISTS proposal_items_set_updated_at ON public.proposal_items;
CREATE TRIGGER proposal_items_set_updated_at
BEFORE UPDATE ON public.proposal_items
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. DIAGNOSTIC APPOINTMENTS
CREATE TABLE IF NOT EXISTS public.diagnostic_appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
  nome TEXT NOT NULL,
  empresa TEXT,
  whatsapp TEXT,
  agendado_para TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'agendado'
    CHECK (status IN ('agendado', 'realizado', 'cancelado')),
  observacoes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS diagnostic_appointments_agendado_para_idx
ON public.diagnostic_appointments (agendado_para);

CREATE INDEX IF NOT EXISTS diagnostic_appointments_lead_id_idx
ON public.diagnostic_appointments (lead_id);

CREATE UNIQUE INDEX IF NOT EXISTS diagnostic_appointments_active_slot_key
ON public.diagnostic_appointments (agendado_para)
WHERE status = 'agendado';

GRANT SELECT, INSERT, UPDATE, DELETE ON public.diagnostic_appointments TO authenticated;
GRANT ALL ON public.diagnostic_appointments TO service_role;

ALTER TABLE public.diagnostic_appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Team can manage diagnostic appointments" ON public.diagnostic_appointments;
CREATE POLICY "Team can manage diagnostic appointments"
ON public.diagnostic_appointments FOR ALL
TO authenticated
USING (public.is_team_member(auth.uid()))
WITH CHECK (public.is_team_member(auth.uid()));

DROP TRIGGER IF EXISTS diagnostic_appointments_set_updated_at ON public.diagnostic_appointments;
CREATE TRIGGER diagnostic_appointments_set_updated_at
BEFORE UPDATE ON public.diagnostic_appointments
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. REALTIME
ALTER TABLE public.leads REPLICA IDENTITY FULL;

DO $$ BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  ALTER TABLE realtime.messages ENABLE ROW LEVEL SECURITY;
  DROP POLICY IF EXISTS "Team members can receive realtime messages" ON realtime.messages;
  CREATE POLICY "Team members can receive realtime messages"
  ON realtime.messages
  FOR SELECT
  TO authenticated
  USING (public.is_team_member(auth.uid()));
EXCEPTION WHEN undefined_table OR insufficient_privilege THEN NULL;
END $$;

-- 10. INITIAL SEED (Soluções empresariais)
INSERT INTO public.services_catalog (
  nome,
  descricao,
  valor_padrao,
  prazo_dias,
  entregaveis,
  scripts_whatsapp,
  forma_pagamento_padrao,
  parcelas_padrao,
  ativo
)
SELECT
  'Soluções empresariais',
  'Oferta guarda-chuva para negócios que precisam de múltiplas frentes ao mesmo tempo, como site, identidade, presença digital, marketing, estratégia e proteção da marca.',
  0,
  30,
  '[]'::jsonb,
  '[
    {
      "titulo": "1. Abertura - soluções empresariais",
      "categoria": "abertura",
      "mensagem": "Olá, [nome]! Tudo bem?\n\nEstou entrando em contato porque, em alguns negócios, não existe um único problema, mas vários pontos que se conectam: presença digital, marca, marketing, site, estrutura comercial e posicionamento.\n\nPosso te mostrar como isso funciona em uma conversa rápida?"
    },
    {
      "titulo": "2. Situação atual - soluções empresariais",
      "categoria": "situacao",
      "mensagem": "Hoje, quais dessas frentes estão mais sensíveis para você: domínio e site, identidade visual, Google, marketing, consultoria estratégica ou proteção da marca?"
    },
    {
      "titulo": "3. Problema - soluções empresariais",
      "categoria": "problema",
      "mensagem": "O que pesa mais hoje: a empresa está sem uma base digital consistente, sem clareza estratégica, sem previsibilidade comercial ou sem proteção e padronização da marca?"
    },
    {
      "titulo": "4. Implicação - soluções empresariais",
      "categoria": "implicacao",
      "mensagem": "Quando essas frentes ficam desconectadas, o negócio perde autoridade, confiança e chance de venda. No fim, cada área puxa para um lado e o resultado fica mais lento.\n\nIsso tem acontecido por aí?"
    },
    {
      "titulo": "5. Necessidade - soluções empresariais",
      "categoria": "necessidade",
      "mensagem": "Se você tivesse uma solução organizada, com prioridades claras e execução por etapas, isso ajudaria o negócio a ganhar mais consistência e resultado?"
    },
    {
      "titulo": "6. Fechamento - soluções empresariais",
      "categoria": "fechamento",
      "mensagem": "Se fizer sentido, eu posso te apresentar uma proposta de soluções empresariais com diagnóstico inicial e os serviços que realmente fazem sentido para o seu caso.\n\nQuer que eu te envie uma visão resumida?"
    }
  ]'::jsonb,
  'a_vista',
  1,
  true
WHERE NOT EXISTS (
  SELECT 1 FROM public.services_catalog WHERE lower(nome) = lower('Soluções empresariais')
);
