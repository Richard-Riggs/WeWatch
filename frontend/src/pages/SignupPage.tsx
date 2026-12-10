import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Form } from '@base-ui/react'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useNext } from '@/hooks/useNext'
import { useAuthLinks } from '@/hooks/useAuthLinks'
import { toast } from '@/components/ui/toast'
import { ApiError } from '@/lib/apiError'
import { authErrorMessage } from '@/lib/auth'
import { Spinner } from '@/components/ui/spinner'
import { Link } from 'react-router'
import PageHeading from '@/components/layout/PageHeading'
import { type SignupInput, useSignup } from '@/hooks/useSignup'

export default function SignupPage() {
  const { mutateAsync, isPending, error } = useSignup()
  const { goToNext } = useNext()
  const { loginPath } = useAuthLinks()
  const fieldErrors =
    error instanceof ApiError && error.status === 422 ? error.fieldErrors : undefined

  const handleSubmit = async (formValues: SignupInput) => {
    try {
      await mutateAsync(formValues)
      goToNext()
    } catch (submitError) {
      if (submitError instanceof ApiError && submitError.status === 422) return
      toast.add({ type: 'error', description: authErrorMessage(submitError) })
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Join WeWatch"
        description="Sign up and settle movie night together"
        className="mt-[6vh] md:mt-[12vh]"
      />
      <Form onFormSubmit={handleSubmit} errors={fieldErrors}>
        <Card className="mx-auto max-w-sm [--card-spacing:--spacing(5)]">
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Email address</FieldLabel>
                <Input required name="emailAddress" type="email" autoComplete="email" />
                <FieldError />
              </Field>
              <Field>
                <FieldLabel>Password</FieldLabel>
                <Input
                  required
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                />
                <FieldError />
                <FieldDescription>Must be at least 8 characters long.</FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Spinner data-icon="inline-start" />}
              Create account
            </Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?
              <Link
                to={loginPath}
                className="ml-2 font-medium text-foreground underline-offset-4 hover:underline"
              >
                Log in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}
