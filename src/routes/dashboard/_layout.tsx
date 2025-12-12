import { Outlet, createFileRoute } from '@tanstack/react-router'

import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { SiteHeader } from '@/components/site-header'
import { AppSidebar } from '@/components/app-sidebar'
import { AppHeader } from '@/components/app-header'


export const Route = createFileRoute('/dashboard/_layout')({
  component: LayoutComponent,
})

function LayoutComponent() {
  return (
    // <SidebarProvider
    //   style={
    //     {
    //       "--sidebar-width": "calc(var(--spacing) * 72)",
    //       "--header-height": "calc(var(--spacing) * 12)",
    //     } as React.CSSProperties
    //   }
    // >
    //   <AppSidebar variant="inset" />
    //   <SidebarInset>
    //     <SiteHeader />
        // <Outlet />
    //   </SidebarInset>
    // </SidebarProvider>
    // make background gray-100
    <div>
      {/* make max width screen md center */}
      <div className="flex h-screen w-screen flex-col max-w-screen-md mx-auto">
        <AppHeader />
      </div>
    </div>
  )
}
