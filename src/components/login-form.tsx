import { createAuthClient } from "better-auth/client";
import { Link, useNavigate } from "@tanstack/react-router";
import z from "zod";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery } from "@tanstack/react-query";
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

type LoginFormProps = {
  email: string;
  password: string;
}

const authClient = createAuthClient();

const signIn = async () => {
  await authClient.signIn.social({
    provider: "google",
  });
};

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate();

  const login = useMutation({
    mutationFn: async ({ email, password }: LoginFormProps & { formApi: any }) => {
      const result = await authClient.signIn.email({
        email,
        password,
      });
      if (result.error) {
        throw result.error;
      }
      return result.data;
    },
    onSuccess: () => navigate({ to: "/dashboard" }),
    onError: (error: any, { formApi }) => {
      if (error.code == 'INVALID_EMAIL_OR_PASSWORD') {
        formApi.setErrorMap({
          onSubmit: {
            fields: {
              password: { message: "Invalid email or password." }
            }
          }
        });
      }
    }
  });

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      await login.mutateAsync({ ...value, formApi });
    },
  })

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}>
            <FieldGroup>
              <form.Field
                name="email"
                children={(field) => {
                  const isInvalid = field.state.meta.errors.length > 0
                  return (
                    <Field>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                        type="text"
                        placeholder="me@example.com"
                        required
                      />
                      {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                  )}}
              />
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid = field.state.meta.errors.length > 0
                  return (
                    <Field>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                        type="password"
                        placeholder="Your password"
                        required
                      />
                      {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                  )}}
              />
              <Field>
                <Button type="submit">Login</Button>
                <Button variant="outline" type="button" onClick={() => signIn()}>
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link to="/signup">Sign up</Link>
                </FieldDescription>
                <FieldDescription className="text-center">
                  <Link to="/forgot-password">Forgot your password?</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
