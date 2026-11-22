import PageHeading from '@/components/layout/PageHeading'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useSession } from '@/hooks/useSession'
import { Button } from '@/components/ui/button'
import { useLogout } from '@/hooks/useLogout'
import { Spinner } from '@/components/ui/spinner'
import { useNavigate } from 'react-router'
import { toast } from '@/components/ui/toast'

export default function AccountPage() {
  const { user } = useSession()
  const { mutateAsync, isPending } = useLogout()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await mutateAsync()
      navigate('/', { replace: true })
    } catch {
      toast.add({
        type: 'error',
        description: 'An error occurred when logging out. Please try again.',
      })
    }
  }

  if (!user) return null
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <PageHeading title="Account" className="text-left" />
      <Card>
        <CardHeader>
          <CardTitle>Email address</CardTitle>
          <CardDescription>{user.emailAddress}</CardDescription>
        </CardHeader>
      </Card>
      <div className="w-full">
        <Button
          disabled={isPending}
          className="w-full min-w-40 sm:w-auto"
          variant="outline"
          onClick={handleLogout}
        >
          {isPending && <Spinner data-icon="inline-start" />}
          Log out
        </Button>
      </div>
    </div>
  )
}
