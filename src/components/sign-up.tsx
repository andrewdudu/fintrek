import { useForm } from '@tanstack/react-form'
import z from 'zod'
import { preview } from 'vite'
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
import { authClient } from "@/lib/auth-client"

const formSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters long'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters long'),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Passwords don't match",
      path: ['confirmPassword'],
    });
  }
})

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  // useForm
  const form = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validators: {
      onChange: formSchema,
      onSubmitAsync: async ({ value }) => {
        const { fullName, email, password } = value
        const { data, error } = await authClient.signUp.email({
          name: fullName,
          email,
          password,
        });

        if (error) {
          console.log('Signup error code:', error.code);
          if (error.code == 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL') {
            // show zod error on email field
            console.log('Setting form error for email field');
            return {
              fields: {
                email: ['test'],
                fullName: 'test',
                password: 'abcd',
              },
            }
          }
        }

        console.log('Sign up successful:', data);
        return null;
      },
    },
  });

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}>
          <FieldGroup>
            <form.Field
              name="fullName"
              children={(field) => {
                const isInvalid = field.state.meta.errors.length > 0
                return <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    aria-invalid={isInvalid}
                    autoComplete="off"
                    type="text"
                    placeholder="John Doe"
                    required />
                  <FieldError errors={field.state.meta.errors}>
                  </FieldError>
                </Field>
              }}
            />

            <form.Field
              name="email"
              children={(field) => {
                const isInvalid = field.state.meta.errors.length > 0
                return <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    aria-invalid={isInvalid}
                    autoComplete="off"
                    type="email"
                    placeholder="me@example.com"
                    required
                  />
                  <FieldError errors={field.state.meta.errors}>
                    {!field.state.meta.isValid && field.state.meta.errors.join(', ')}
                  </FieldError>
                  <FieldDescription>
                    We&apos;ll use this to contact you. We will not share your email
                    with anyone else.
                  </FieldDescription>
                </Field>
              }}
            />

            <form.Field
              name="password"
              children={(field) => {
                const isInvalid = field.state.meta.errors.length > 0
                return <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input id={field.name} name={field.name} value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} onBlur={field.handleBlur} aria-invalid={isInvalid} type="password" autoComplete='off' required />
                  <FieldDescription>
                    Must be at least 8 characters long.
                  </FieldDescription>
                  <FieldError errors={field.state.meta.errors}>
                    {!field.state.meta.isValid && field.state.meta.errors.join(', ')}
                  </FieldError>
                </Field>
              }}
            />

            <form.Field
              name="confirmPassword"
              children={(field) => {
                const isInvalid = field.state.meta.errors.length > 0
                return <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input id={field.name} name={field.name} value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} onBlur={field.handleBlur} aria-invalid={isInvalid} type="password" autoComplete='off' required />
                  <FieldDescription>
                    Please re-enter your password.
                  </FieldDescription>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              }}
            />
            <FieldGroup>
              <Field>
                <Button type="submit">Create Account</Button>
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="#">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
