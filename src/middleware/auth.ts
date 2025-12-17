import { redirect } from "@tanstack/react-router";
import { createMiddleware } from "@tanstack/react-start";
import { auth } from "@/lib/auth";

export const authMiddleware = createMiddleware().server(
    async ({ next, request }) => {
        const session = await auth.api.getSession({ headers: request.headers })

        console.log("Auth Middleware - Session:", session)
        if (!session) {
            throw redirect({ to: "/login" })
        }

        const path = new URL(request.url).pathname
        if (path === '/login') {
          throw redirect({ to: '/dashboard' })
        }

        return await next()
    }
);