import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const appCss = "/assets/styles-GYHOEMla.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const faviconUrl = "/assets/favicon-orientamais-DIqnLMrn.png";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$7 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Orientomais Consultoria | Fernando Ramalho" },
      { name: "description", content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Orientomais Consultoria | Fernando Ramalho" },
      { property: "og:description", content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Orientomais Consultoria | Fernando Ramalho" },
      { name: "twitter:description", content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cc572aff-7623-4d4a-bd85-237f8839caa4/id-preview-3cbdefbb--81072e71-b3a3-4e83-bbc1-78072d59c1e9.lovable.app-1780419643921.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cc572aff-7623-4d4a-bd85-237f8839caa4/id-preview-3cbdefbb--81072e71-b3a3-4e83-bbc1-78072d59c1e9.lovable.app-1780419643921.png" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" },
      { rel: "icon", type: "image/png", href: faviconUrl },
      { rel: "apple-touch-icon", href: faviconUrl }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$7.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$6 = () => import("./login-D7BItGqc.mjs");
const Route$6 = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Entrar — Orientamais CRM"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./crm-G3hiUZal.mjs");
const Route$5 = createFileRoute("/crm")({
  head: () => ({
    meta: [{
      title: "CRM — Orientamais"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./index-2ecNEEoF.mjs");
const Route$4 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Orientamais | Orientação Gratuita para Empreendedores"
    }, {
      name: "description",
      content: "Sessão de orientação gratuita: clareza, estratégia e direção para o seu negócio crescer com método. Garanta sua vaga."
    }, {
      property: "og:title",
      content: "Orientamais | Orientação Gratuita para Empreendedores"
    }, {
      property: "og:description",
      content: "Sessão de orientação gratuita: clareza, estratégia e direção para o seu negócio crescer."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./crm.sprint-comercial-C5zhz3PG.mjs");
const Route$3 = createFileRoute("/crm/sprint-comercial")({
  head: () => ({
    meta: [{
      title: "Sprint Comercial — Orientamais"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./crm.servicos-D-kPuEpz.mjs");
const Route$2 = createFileRoute("/crm/servicos")({
  head: () => ({
    meta: [{
      title: "Catálogo de Serviços — Orientamais"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./crm.fluxo-vendedor-zyKaD157.mjs");
const Route$1 = createFileRoute("/crm/fluxo-vendedor")({
  head: () => ({
    meta: [{
      title: "Fluxo Vendedor — Orientamais"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./crm.agenda-D4JeARgS.mjs");
const Route = createFileRoute("/crm/agenda")({
  head: () => ({
    meta: [{
      title: "Agenda — Orientamais"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const LoginRoute = Route$6.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$7
});
const CrmRoute = Route$5.update({
  id: "/crm",
  path: "/crm",
  getParentRoute: () => Route$7
});
const IndexRoute = Route$4.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$7
});
const CrmSprintComercialRoute = Route$3.update({
  id: "/sprint-comercial",
  path: "/sprint-comercial",
  getParentRoute: () => CrmRoute
});
const CrmServicosRoute = Route$2.update({
  id: "/servicos",
  path: "/servicos",
  getParentRoute: () => CrmRoute
});
const CrmFluxoVendedorRoute = Route$1.update({
  id: "/fluxo-vendedor",
  path: "/fluxo-vendedor",
  getParentRoute: () => CrmRoute
});
const CrmAgendaRoute = Route.update({
  id: "/agenda",
  path: "/agenda",
  getParentRoute: () => CrmRoute
});
const CrmRouteChildren = {
  CrmAgendaRoute,
  CrmFluxoVendedorRoute,
  CrmServicosRoute,
  CrmSprintComercialRoute
};
const CrmRouteWithChildren = CrmRoute._addFileChildren(CrmRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  CrmRoute: CrmRouteWithChildren,
  LoginRoute
};
const routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
