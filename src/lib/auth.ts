import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import { prisma } from "./prisma";
import { sendEmail } from "@/lib/email";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      sendResetPassword: async ({ user, url }) => {
        console.log('Sending password reset email to:', user.email, 'with url:', url);
        await sendEmail({
          to: user.email,
          subject: "Reset your password",
          html: `Click the link to reset your password: <a href="${url}">${url}</a>`,
        });
      },
      onPasswordReset: async ({ user }) => {
        console.log('Password has been reset for user:', user.email);
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendVerificationEmail: async ({ user, url }) => {
        console.log('Sending verification email to:', user.email, 'with url:', url);
        // await resend.emails.send({
        //   from: 'onboarding@resend.dev',
        //   to: user.email,
        //   subject: "Verify your email address",
        //   html: `Click the link to verify your email: ${url}`,
        // });
        await sendEmail({
          to: user.email,
          subject: "Verify your email address",
          html: `Click the link to verify your email: <a href="${url}">${url}</a>`,
        });
      },
    },
    socialProviders: {
      google: { 
        prompt: "select_account",
        clientId: process.env.GOOGLE_CLIENT_ID as string, 
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
      }, 
    }
});