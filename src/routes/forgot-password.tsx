import { createFileRoute } from '@tanstack/react-router'
import { ForgotPassword } from '@/components/forgot-password'

export const Route = createFileRoute('/forgot-password')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
    <div className="w-full max-w-sm">
      <ForgotPassword />
    </div>
  </div>
}
