import { ArrowUpIcon, Bell } from "lucide-react";
import { IconLogout } from "@tabler/icons-react";
import { useNavigate } from "node_modules/@tanstack/react-router/dist/esm/useNavigate";
import RevealText from "./smoothui/reveal-text";
import { Button } from "./ui/button";
import BasicDropdown from "./smoothui/basic-dropdown";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client" // import the auth client

export function AppHeader({ ...props }: React.ComponentProps<'header'>) {
  const { 
    data: session, 
    isPending, // loading state
    error, // error object
    refetch // refetch the session
  } = authClient.useSession() 
  const navigate = useNavigate()

  const logout = async () => {
    await authClient.signOut()
    navigate({ to: '/login' })
  }

  console.log("AppHeader session:", session, isPending, error);

  return (
    <header
      className="flex h-12 items-center border-b border-border px-4 shadow-sm"
      {...props}
    >
      {/* left section */}
      {/* handle overflow to triple dot */}
      <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm leading-tight max-w-xs overflow-hidden">
        {!isPending &&<DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 px-2 py-1.5">
              <Avatar className="h-8 w-8 rounded-full">
                <AvatarImage src={session?.user.image ?? undefined} alt={session?.user.name ?? undefined} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                {/* <span className="truncate font-medium">{session?.user.name}</span> */}
                <RevealText direction="left" className="truncate font-medium">
                  {session?.user.name}
                </RevealText>
                <RevealText direction="left" className="text-muted-foreground truncate text-xs">
                <span className="text-muted-foreground truncate text-xs">
                  {session?.user.email}
                </span>
                </RevealText>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {/* make menu content have the same width as the trigger button */}
            <DropdownMenuItem onClick={logout}>
              <IconLogout />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>}
      </div>
      {/* right section */}
      <div className="ml-auto flex gap-2">
        {/* add any right section content here */}
        <BasicDropdown label="Day" items={
          [
            { id: 'd', label: 'Day' },
            { id: 'w', label: 'Week' },
            { id: 'm', label: 'Month' },
          ]
        }/>
        <Button variant="outline" className="relative">
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-green-500 ring-2 ring-background" />
          <Bell />
        </Button>
      </div>
    </header>
  )
}