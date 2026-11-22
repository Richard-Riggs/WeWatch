import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Form } from '@base-ui/react'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useLogin, type LoginInput } from '@/hooks/useLogin'
import { useGoToNext } from '@/hooks/useGoToNext'
import { toast } from '@/components/ui/toast'
import { ApiError } from '@/lib/api'
import { Spinner } from '@/components/ui/spinner'
import { Link } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'

export default function LoginPage() {
  const { mutateAsync, isPending } = useLogin()
  const goToNext = useGoToNext()

  const handleSubmit = async (values: LoginInput) => {
    try {
      await mutateAsync(values)
      goToNext()
    } catch (error) {
      toast.add({ type: 'error', description: loginErrorMessage(error) })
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
                  <Link className="text-sm text-muted-foreground" to="/password/reset">
                    Forgot your password?
                  </Link>
                </div>
                <Input required name="password" type="password" autoComplete="current-password" />
                <FieldError />
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Spinner data-icon="inline-start" />}
              Log in
            </Button>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}

function loginErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 401) return 'Invalid email address or password.'
  if (error instanceof ApiError && error.status === 429) return error.message
  return 'Something went wrong. Please try again.'
}
