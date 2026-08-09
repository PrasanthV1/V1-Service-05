import { motion } from 'framer-motion'
import { Skeleton } from '@components/ui'
import { ErrorState } from '@components/common'
import type { ProductCardData } from '@features/customer/home/presenters'
import {
  ProductImageGallery,
  WishlistButton,
  ShareButton,
  ProductActionBar,
  ProductReviewsSection,
  RelatedProductsSection,
} from '../components'
import type { ProductDetailData, ProductReviewItemData } from '../presenters'

interface ProductViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  product: ProductDetailData | null

  isWishlisted: boolean
  onToggleWishlist: () => void
  wishlistDisabled: boolean

  cartQuantity: number
  onAddToCart: () => void
  onIncrement: () => void
  onDecrement: () => void
  onBuyNow: () => void
  justAdded: boolean

  reviews: ProductReviewItemData[]
  reviewsLoading: boolean

  relatedProducts: ProductCardData[]
  relatedLoading: boolean
}

export function ProductView({
  isLoading,
  isError,
  onRetry,
  product,
  isWishlisted,
  onToggleWishlist,
  wishlistDisabled,
  cartQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
  onBuyNow,
  justAdded,
  reviews,
  reviewsLoading,
  relatedProducts,
  relatedLoading,
}: ProductViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-96 w-full rounded-3xl" />
        <Skeleton className="h-6 w-2/3 rounded-lg" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError || !product) {
    return <ErrorState title="Couldn't load this product" onRetry={onRetry} />
  }

  return (
    <div className="flex flex-col gap-6 pb-24 sm:pb-6">
      <ProductImageGallery images={product.images} />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col gap-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {product.categoryName}
              {product.brand ? ` · ${product.brand}` : ''}
            </p>
            <h1 className="font-display text-xl font-bold text-foreground">{product.name}</h1>
            <p className="mt-0.5 text-sm text-muted-foreground">{product.weight}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <ShareButton title={product.name} text={`Check out ${product.name} on V1 Service`} />
            <WishlistButton
              isWishlisted={isWishlisted}
              onToggle={onToggleWishlist}
              disabled={wishlistDisabled}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-numeric text-2xl font-bold text-foreground">
            {product.sellingPriceLabel}
          </span>
          {product.isOnOffer && (
            <>
              <span className="font-numeric text-base text-muted-foreground line-through">
                {product.mrpLabel}
              </span>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold font-display text-accent">
                {product.discountPercent}% off
              </span>
            </>
          )}
        </div>

        <p
          className={
            product.inStock
              ? 'text-sm font-medium text-success'
              : 'text-sm font-medium text-destructive'
          }
        >
          {product.stockLabel}
        </p>

        {product.description && (
          <div>
            <h2 className="mb-1 font-display text-sm font-semibold text-foreground">Description</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
          </div>
        )}

        <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-secondary p-3 text-xs sm:grid-cols-4">
          <div>
            <dt className="text-muted-foreground">Category</dt>
            <dd className="font-medium text-foreground">{product.categoryName}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Weight</dt>
            <dd className="font-numeric font-medium text-foreground">{product.weight}</dd>
          </div>
          {product.brand && (
            <div>
              <dt className="text-muted-foreground">Brand</dt>
              <dd className="font-medium text-foreground">{product.brand}</dd>
            </div>
          )}
          <div>
            <dt className="text-muted-foreground">SKU</dt>
            <dd className="font-numeric font-medium text-foreground">{product.sku}</dd>
          </div>
        </dl>
      </motion.div>

      <ProductActionBar
        inStock={product.inStock}
        cartQuantity={cartQuantity}
        onAddToCart={onAddToCart}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        onBuyNow={onBuyNow}
        justAdded={justAdded}
      />

      <ProductReviewsSection
        rating={product.rating}
        totalReviews={product.totalReviews}
        reviews={reviews}
        isLoading={reviewsLoading}
      />

      <RelatedProductsSection products={relatedProducts} isLoading={relatedLoading} />
    </div>
  )
}
