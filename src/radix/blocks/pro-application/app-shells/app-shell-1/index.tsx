"use client";

import * as React from "react";

import { AppShellHeader1 } from "@/radix/blocks/pro-application/app-shell-headers/app-shell-header-1";
import { AppSidebar } from "@/radix/blocks/pro-application/app-shells/app-shell-1/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/radix/ui/sidebar";

/**
 * Expects to be given a height — `h-svh` on the page, or an already-sized
 * parent — because the sidebar and the content each scroll inside the shell
 * rather than growing the page.
 */
export function AppShell1({
  children,
  sidebar,
  header,
}: {
  children?: React.ReactNode;
  /** Replaces the sample sidebar. */
  sidebar?: React.ReactNode;
  /** Replaces the sample header; it renders inside the sidebar provider. */
  header?: React.ReactNode;
}) {
  return (
    <SidebarProvider className="relative h-full min-h-0">
      {sidebar ?? <AppSidebar />}

      <SidebarInset className="min-h-0 min-w-0 overflow-hidden">
        {header ?? <AppShellHeader1 />}

        <div className="flex flex-1 flex-col gap-(--sc-space-5) overflow-auto p-(--sc-space-5)">
          {children ?? (
            <div className="flex flex-1 items-center justify-center">
              <p className="cn-sc-text-sm text-muted-foreground">
                Your page renders here.
              </p>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
