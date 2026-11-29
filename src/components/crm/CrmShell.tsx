import type React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronRight,
  ExternalLink,
  LogOut,
  Package,
  Target,
  Users2,
  Workflow,
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import logoUrl from "@/assets/logo orientamais.png";
import faviconUrl from "@/assets/favicon-orientamais.png";
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const NAV = [
  { title: "Funil de clientes", url: "/crm", icon: Users2 },
  { title: "Fluxo vendedor", url: "/crm/fluxo-vendedor", icon: Target },
  { title: "Sprint comercial", url: "/crm/sprint-comercial", icon: Workflow },
  { title: "Agenda", url: "/crm/agenda", icon: CalendarDays },
  { title: "Catálogo de serviços", url: "/crm/servicos", icon: Package },
];

const RAIL_BG = "w-12 shrink-0 bg-[oklch(0.16_0.045_155)] flex items-center justify-center";

function RailTooltip({
  label,
  show,
  children,
}: {
  label: string;
  show: boolean;
  children: React.ReactNode;
}) {
  if (!show) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={8} className="font-semibold shadow-md">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

function CrmSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  const closeMobile = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar
      collapsible="icon"
      className="!border-r-0 [&_[data-sidebar=sidebar]]:!border-r-0 [&_[data-sidebar=sidebar]]:bg-[oklch(0.21_0.05_155)] [&_[data-sidebar=sidebar]]:text-white [&_[data-sidebar=sidebar]]:overflow-hidden"
    >
      <div className="flex flex-col h-full w-full">
        {/* HEADER ROW */}
        <div className="h-16 flex items-stretch shrink-0">
          <div className={RAIL_BG}>
            <RailTooltip label="Orientamais" show={collapsed}>
              <Link
                to="/"
                onClick={closeMobile}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 transition"
              >
                <img src={faviconUrl} alt="Orientamais" className="h-6 w-6 rounded-md" />
              </Link>
            </RailTooltip>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0 px-4 flex items-center justify-between gap-2 border-b border-white/10">
              <Link to="/" onClick={closeMobile} className="flex items-center gap-2 min-w-0">
                <img src={logoUrl} alt="Orientamais" className="h-5 w-auto" />
              </Link>
              <span className="inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-[0.6rem] font-extrabold tracking-wider text-primary-foreground uppercase shrink-0">
                CRM
              </span>
            </div>
          )}
        </div>

        {/* SECTION LABEL ROW */}
        <div className="flex items-stretch shrink-0">
          <div className={`${RAIL_BG} pt-4 pb-1.5`} />
          {!collapsed && (
            <div className="flex-1 px-4 pt-4 pb-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-white/50">
              Painel
            </div>
          )}
        </div>

        {/* NAV ITEMS (row-by-row so icons and labels stay perfectly aligned) */}
        <nav className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden">
          {NAV.map((item) => {
            const active =
              item.url === "/crm" ? pathname === "/crm" : pathname.startsWith(item.url);
            return (
              <div key={item.url} className="flex items-stretch shrink-0">
                <div className={`${RAIL_BG} py-1`}>
                  <RailTooltip label={item.title} show={collapsed}>
                    <Link
                      to={item.url}
                      onClick={closeMobile}
                      className={`flex h-10 w-9 items-center justify-center rounded-xl transition ${
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-white/65 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                    </Link>
                  </RailTooltip>
                </div>

                {!collapsed && (
                  <div className="flex-1 min-w-0 pl-3 py-1 flex items-center">
                    <Link
                      to={item.url}
                      onClick={closeMobile}
                      className={`relative w-full h-10 flex items-center justify-between gap-2 text-sm pl-4 pr-3 transition ${
                        active
                          ? "rounded-l-full bg-background text-foreground font-bold before:content-[''] before:absolute before:right-0 before:-top-4 before:h-4 before:w-4 before:rounded-br-full before:shadow-[6px_6px_0_0_var(--background)] before:pointer-events-none after:content-[''] after:absolute after:right-0 after:-bottom-4 after:h-4 after:w-4 after:rounded-tr-full after:shadow-[6px_-6px_0_0_var(--background)] after:pointer-events-none"
                          : "rounded-full mr-3 text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="truncate">{item.title}</span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition ${
                          active ? "text-foreground/70" : "text-white/40"
                        }`}
                      />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}

          {/* FILLER ROW */}
          <div className="flex-1 flex items-stretch min-h-4">
            <div className={RAIL_BG} />
            {!collapsed && <div className="flex-1" />}
          </div>
        </nav>

        {/* FOOTER ROWS */}
        <div className="flex flex-col shrink-0">
          <div className="flex items-stretch">
            <div className={`${RAIL_BG} pt-2 pb-1`}>
              <RailTooltip label="Voltar para o site" show={collapsed}>
                <Link
                  to="/"
                  onClick={closeMobile}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white/65 hover:bg-white/10 hover:text-white transition"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </RailTooltip>
            </div>
            {!collapsed && (
              <div className="flex-1 px-3 pt-2 pb-1 border-t border-white/10 flex items-center">
                <Link
                  to="/"
                  onClick={closeMobile}
                  className="w-full h-9 flex items-center rounded-xl px-3 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white transition"
                >
                  Voltar para o site
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-stretch">
            <div className={`${RAIL_BG} pb-2.5 pt-0.5`}>
              <RailTooltip label="Sair da conta" show={collapsed}>
                <button
                  type="button"
                  onClick={logout}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white/65 hover:bg-destructive/25 hover:text-red-200 transition"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </RailTooltip>
            </div>
            {!collapsed && (
              <div className="flex-1 px-3 pb-2.5 pt-0.5 flex items-center">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full h-9 flex items-center rounded-xl px-3 text-xs font-medium text-white/75 hover:bg-destructive/25 hover:text-red-200 transition"
                >
                  Sair da conta
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Sidebar>
  );
}

export function CrmShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="theme-landing min-h-screen flex w-full bg-background text-foreground">
        <CrmSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center gap-3 px-4 md:px-6 border-b border-border bg-background/90 backdrop-blur sticky top-0 z-20">
            <SidebarTrigger className="rounded-full border border-border bg-card hover:bg-secondary" />
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-bold tracking-tight truncate">{title}</h1>
              {subtitle && (
                <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
              )}
            </div>
            {actions}
          </header>
          <main className="flex-1 overflow-auto bg-background">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
