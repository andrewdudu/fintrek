import {
  IconChevronCompactRight,
} from "@tabler/icons-react"

import { Link } from "@tanstack/react-router"
import {
  Avatar,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavLoggedOut() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Link to="/login">
          <SidebarMenuButton
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <Avatar className="h-8 w-8 rounded-lg grayscale">
              <AvatarImage src={"https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"} alt={"Signed Out"} />
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">Sign In</span>
              <span className="text-muted-foreground truncate text-xs">
                Sign In
              </span>
            </div>
            <IconChevronCompactRight className="ml-auto size-4" />
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
