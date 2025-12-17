import { createAuthClient } from "better-auth/client";
import { Link, useNavigate } from "@tanstack/react-router";
import z from "zod";
import { useForm } from "@tanstack/react-form";
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const authClient = createAuthClient();

const formSchema = z.object({
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Passwords don't match",
      path: ['confirmPassword'],
    });
  }
})

export function ResetPassword({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      const { password, confirmPassword } = value;
      const { data, error } = await authClient.resetPassword({
        newPassword: password,
        token: new URLSearchParams(window.location.search).get('token') || '',
      });

      if (error) {
        console.log("Login error code:", error.code);
        return
      }

      navigate({ to: "/login" })
    },
  })

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            Enter your new password below to reset your password.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}>
            <FieldGroup>
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid = field.state.meta.errors.length > 0
                  return (
                    <Field>
                      <FieldLabel htmlFor="password">New password</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                        type="password"
                        placeholder="Your new password"
                        required
                      />
                      {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                  )}}
              />
              <form.Field
                name="confirmPassword"
                children={(field) => {
                  const isInvalid = field.state.meta.errors.length > 0
                  return (
                    <Field>
                      <FieldLabel htmlFor="confirmPassword">Confirm new password</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                        type="password"
                        placeholder="Confirm your new password"
                        required
                      />
                      {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                  )}}
              />
              <Field>
                <Button type="submit">Reset Password</Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
