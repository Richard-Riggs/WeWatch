import { Form } from '@base-ui/react'
import { cn } from 'cn'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { ApiError } from '@/lib/apiError'

export type ListNameInput = { name: string }

type Props = {
  defaultValue?: string
  submitLabel: string
  label?: string
  isPending: boolean
  error: Error | null
  onSubmit: (values: ListNameInput) => void
  onCancel?: () => void
  className?: string
}

export default function ListNameForm({
  defaultValue,
  submitLabel,
  label = 'Watchlist name',
  isPending,
  error,
  onSubmit,
  onCancel,
  className,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  // autoFocus makes iOS Safari scroll the page behind the sheet
  useEffect(() => inputRef.current?.focus({ preventScroll: true }), [])
  const fieldErrors =
    error instanceof ApiError && error.status === 422 ? error.fieldErrors : undefined

  return (
    <Form
      onFormSubmit={onSubmit}
      errors={fieldErrors}
      className={cn('flex flex-col gap-3 px-4 pt-3 pb-4', className)}
    >
      <Field>
        <FieldLabel>{label}</FieldLabel>
        <Input
          required
          ref={inputRef}
          name="name"
          defaultValue={defaultValue}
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
