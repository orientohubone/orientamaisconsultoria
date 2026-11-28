import { o as __toESM, r as __exportAll } from "../_runtime.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as lazyRouteComponent, d as Link, l as createFileRoute, n as Scripts, o as createRouter, p as useRouter, r as HeadContent, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DPBp2V5Y.js
var router_DPBp2V5Y_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C4aTwW4i.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var favicon_orientamais_default = "/assets/favicon-orientamais-DIqnLMrn.png";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Orientomais Consultoria | Fernando Ramalho" },
			{
				name: "description",
				content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado."
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "Orientomais Consultoria | Fernando Ramalho"
			},
			{
				property: "og:description",
				content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			},
			{
				name: "twitter:title",
				content: "Orientomais Consultoria | Fernando Ramalho"
			},
			{
				name: "twitter:description",
				content: "Programa de orientação empresarial gratuita, orientação que gera clareza. Decisão que gera resultado."
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cc572aff-7623-4d4a-bd85-237f8839caa4/id-preview-3cbdefbb--81072e71-b3a3-4e83-bbc1-78072d59c1e9.lovable.app-1780419643921.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cc572aff-7623-4d4a-bd85-237f8839caa4/id-preview-3cbdefbb--81072e71-b3a3-4e83-bbc1-78072d59c1e9.lovable.app-1780419643921.png"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap"
			},
			{
				rel: "icon",
				type: "image/png",
				href: favicon_orientamais_default
			},
			{
				rel: "apple-touch-icon",
				href: favicon_orientamais_default
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$6 = () => import("./login-CqYPvRWs.mjs");
var Route$6 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Entrar — Orientamais CRM" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./crm-Cx_dxubQ.mjs");
var Route$5 = createFileRoute("/crm")({
	head: () => ({ meta: [{ title: "CRM — Orientamais" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./routes-BzR4B9eL.mjs");
var Route$4 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Orientamais | Orientação Gratuita para Empreendedores" },
		{
			name: "description",
			content: "Sessão de orientação gratuita: clareza, estratégia e direção para o seu negócio crescer com método. Garanta sua vaga."
		},
		{
			property: "og:title",
			content: "Orientamais | Orientação Gratuita para Empreendedores"
		},
		{
			property: "og:description",
			content: "Sessão de orientação gratuita: clareza, estratégia e direção para o seu negócio crescer."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./crm.sprint-comercial-D0bD8iH4.mjs");
var Route$3 = createFileRoute("/crm/sprint-comercial")({
	head: () => ({ meta: [{ title: "Sprint Comercial — Orientamais" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./crm.servicos-D0G8bMd_.mjs");
var Route$2 = createFileRoute("/crm/servicos")({
	head: () => ({ meta: [{ title: "Catálogo de Serviços — Orientamais" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./crm.fluxo-vendedor-iroLCjNv.mjs");
var Route$1 = createFileRoute("/crm/fluxo-vendedor")({
	head: () => ({ meta: [{ title: "Fluxo Vendedor — Orientamais" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./crm.agenda-Bs4ESFQt.mjs");
var Route = createFileRoute("/crm/agenda")({
	head: () => ({ meta: [{ title: "Agenda — Orientamais" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var LoginRoute = Route$6.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$7
});
var CrmRoute = Route$5.update({
	id: "/crm",
	path: "/crm",
	getParentRoute: () => Route$7
});
var IndexRoute = Route$4.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var CrmSprintComercialRoute = Route$3.update({
	id: "/sprint-comercial",
	path: "/sprint-comercial",
	getParentRoute: () => CrmRoute
});
var CrmServicosRoute = Route$2.update({
	id: "/servicos",
	path: "/servicos",
	getParentRoute: () => CrmRoute
});
var CrmFluxoVendedorRoute = Route$1.update({
	id: "/fluxo-vendedor",
	path: "/fluxo-vendedor",
	getParentRoute: () => CrmRoute
});
var CrmRouteChildren = {
	CrmAgendaRoute: Route.update({
		id: "/agenda",
		path: "/agenda",
		getParentRoute: () => CrmRoute
	}),
	CrmFluxoVendedorRoute,
	CrmServicosRoute,
	CrmSprintComercialRoute
};
var rootRouteChildren = {
	IndexRoute,
	CrmRoute: CrmRoute._addFileChildren(CrmRouteChildren),
	LoginRoute
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { getRouter, router_DPBp2V5Y_exports as t };
