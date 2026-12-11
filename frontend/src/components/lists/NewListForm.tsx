import { Form } from '@base-ui/react'
import { cn } from 'cn'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { type CreateMovieListInput, useCreateMovieList } from '@/hooks/useCreateMovieList'
import { ApiError } from '@/lib/apiError'

type Props = {
  movieId: number
  label?: string
  className?: string
  onCreated?: () => void
  onCancel?: () => void
}

export default function NewListForm({
  movieId,
  label = 'List name',
  className,
  onCreated,
  onCancel,
}: Props) {
  const { mutate, isPending, error } = useCreateMovieList(movieId)
  const inputRef = useRef<HTMLInputElement>(null)

  // autoFocus makes iOS Safari scroll the page behind the sheet
  useEffect(() => inputRef.current?.focus({ preventScroll: true }), [])
  const fieldErrors =
    error instanceof ApiError && error.status === 422 ? error.fieldErrors : undefined

  const handleSubmit = (values: CreateMovieListInput) => mutate(values, { onSuccess: onCreated })

  return (
    <Form
      onFormSubmit={handleSubmit}
      errors={fieldErrors}
      className={cn('flex flex-col gap-3 px-4 pt-3 pb-4', className)}
    >
      <Field>
        <FieldLabel>{label}</FieldLabel>
        <Input
          required
          ref={inputRef}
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
          Create list
        </Button>
      </div>
    </Form>
  )
}
