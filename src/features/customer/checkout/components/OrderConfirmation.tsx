import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, ShoppingBag, Bike } from 'lucide-react'
import { Button } from '@components/ui'
import { ROUTES } from '@config/routes'
import type { Order } from '@types'

export function OrderConfirmation({ order }: { order: Order }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col items-center gap-4 py-10 text-center"
    >
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-success"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.span>

      <div>
        <h1 className="font-display text-xl font-bold text-foreground">Order placed!</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your order from <span className="font-medium text-foreground">{order.shopName}</span> is confirmed.
        </p>
      </div>

      <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">Order number</p>
        <p className="font-numeric text-lg font-bold text-foreground">{order.orderNumber}</p>
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          {order.fulfilmentMethod === 'pickup' ? (
            <>
              <ShoppingBag className="h-4 w-4" />
              Pickup at shop
            </>
          ) : (
            <>
              <Bike className="h-4 w-4" />
              Delivery
            </>
          )}
        </div>
      </div>

      <div className="flex w-full max-w-xs flex-col gap-2">
        <Link to={ROUTES.customer.orderDetails(order.id)}>
          <Button size="lg" className="w-full">
            Track Order
          </Button>
        </Link>
        <Link to={ROUTES.customer.home}>
          <Button variant="outline" size="lg" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </motion.div>
  )
}
