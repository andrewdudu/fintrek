import * as React from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute, redirect } from '@tanstack/react-router'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { Loader, LoaderIcon } from 'lucide-react'
import appCss from '../styles.css?url'
import type { Theme} from "@/components/theme-provider";
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { getLocalStorageWithDefault } from '@/function/client/local-storage'
import { authClient } from '@/lib/auth-client'
import { Spinner } from '@/components/ui/spinner'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Fintrek',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  const { isPending } = authClient.useSession()
  const { setTheme } = useTheme()

  React.useEffect(() => {
    const chosenTheme = getLocalStorageWithDefault('vite-ui-theme', 'dark')
    setTheme(chosenTheme as Theme)
  }, [])

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider storageKey="vite-ui-theme">
          {isPending ? <div className="flex h-screen w-full items-center justify-center">
            <Spinner className="centered size-12" />
          </div> : <Outlet />}
        </ThemeProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
