import { Form } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { type CreateMovieListInput, useCreateMovieList } from '@/hooks/useCreateMovieList'
import { ApiError } from '@/lib/apiError'

type Props = {
  movieId: number
  submitLabel: string
  onCreated: () => void
  onCancel?: () => void
}

export default function NewListForm({ movieId, submitLabel, onCreated, onCancel }: Props) {
  const { mutate, isPending, error } = useCreateMovieList(movieId)
  const fieldErrors =
    error instanceof ApiError && error.status === 422 ? error.fieldErrors : undefined

  const handleSubmit = (values: CreateMovieListInput) => mutate(values, { onSuccess: onCreated })

  return (
    <Form
      onFormSubmit={handleSubmit}
      errors={fieldErrors}
      className="flex flex-col gap-2.5 border-t px-4 pt-3 pb-4"
    >
      <Field>
        <FieldLabel>List name</FieldLabel>
        <Input
          required
          autoFocus
          name="name"
          maxLength={60}
          placeholder="Friday night"
          autoComplete="off"
          className="h-9"
        />
        <FieldError />
      </Field>
      <div className="flex gap-2">
        {onCancel && (
          <Button type="button" variant="outline" className="h-9 flex-1" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" className="h-9 flex-1" disabled={isPending}>
          {isPending && <Spinner data-icon="inline-start" />}
          {submitLabel}
        </Button>
      </div>
    </Form>
  )
}
