import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Input,
  Label,
  Button,
} from '@components/ui'
import { addressSchema, type AddressFormValues } from '../schemas'

interface AddAddressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: AddressFormValues) => void
  isSubmitting: boolean
}

const LABELS: AddressFormValues['label'][] = ['Home', 'Work', 'Other']

export function AddAddressDialog({ open, onOpenChange, onSubmit, isSubmitting }: AddAddressDialogProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: { label: 'Home', line1: '', line2: '', city: '', state: '', pincode: '' },
  })

  const activeLabel = watch('label')

  function handleFormSubmit(values: AddressFormValues) {
    onSubmit(values)
    reset()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add delivery address</DialogTitle>
          <DialogDescription>We'll use this to estimate delivery time and charges.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-3" noValidate>
          <div className="flex gap-2">
            {LABELS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setValue('label', label)}
                className={
                  activeLabel === label
                    ? 'flex-1 rounded-xl bg-primary py-2 text-sm font-semibold font-display text-primary-foreground'
                    : 'flex-1 rounded-xl bg-secondary py-2 text-sm font-semibold font-display text-muted-foreground'
                }
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="line1">House / Flat / Street</Label>
            <Input id="line1" placeholder="221B, Baker Street" {...register('line1')} />
            {errors.line1 && <p className="text-xs font-medium text-destructive">{errors.line1.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="line2">Landmark (optional)</Label>
            <Input id="line2" placeholder="Near Central Park" {...register('line2')} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register('city')} />
              {errors.city && <p className="text-xs font-medium text-destructive">{errors.city.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="state">State</Label>
              <Input id="state" {...register('state')} />
              {errors.state && <p className="text-xs font-medium text-destructive">{errors.state.message}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pincode">Pincode</Label>
            <Input id="pincode" inputMode="numeric" maxLength={6} {...register('pincode')} />
            {errors.pincode && <p className="text-xs font-medium text-destructive">{errors.pincode.message}</p>}
          </div>

          <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-2">
            Save Address
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
