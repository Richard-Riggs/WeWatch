import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Form } from '@base-ui/react'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useLogin, type LoginInput } from '@/hooks/useLogin'
import { useNext } from '@/hooks/useNext'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { toast } from '@/components/ui/toast'
import { authErrorMessage } from '@/lib/auth'
import { Spinner } from '@/components/ui/spinner'
import { Link } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'

export default function LoginPage() {
  const { mutateAsync, isPending } = useLogin()
  const { goToNext } = useNext()
  const { signupPath } = useAuthLinks()

  const handleSubmit = async (values: LoginInput) => {
    try {
      await mutateAsync(values)
      goToNext()
    } catch (error) {
      toast.add({ type: 'error', description: authErrorMessage(error) })
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Welcome back"
        description="Let's find something to watch"
        className="mt-[6vh] md:mt-[12vh]"
      />
      <Form onFormSubmit={handleSubmit}>
        <Card className="mx-auto max-w-sm [--card-spacing:--spacing(5)]">
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Email address</FieldLabel>
                <Input required name="emailAddress" type="email" autoComplete="email" />
                <FieldError />
              </Field>
              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel>Password</FieldLabel>
                  <Link
                    className="text-sm text-muted-foreground hover:text-foreground"
                    to="/password/reset"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input required name="password" type="password" autoComplete="current-password" />
                <FieldError />
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Spinner data-icon="inline-start" />}
              Log in
            </Button>
            <p className="text-sm text-muted-foreground">
              New to WeWatch?
              <Link
                to={signupPath}
                className="ml-2 font-medium text-foreground underline-offset-4 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}
