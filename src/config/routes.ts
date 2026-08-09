/**
 * Central route registry. Nothing in the app should hardcode a path
 * string outside this file — screens, links, and redirects all import
 * from here so renaming a route is a one-line change.
 */
export const ROUTES = {
  // Public / auth
  root: '/',
  login: '/login',
  registerCustomer: '/register',
  registerSeller: '/seller/register',
  sellerLogin: '/seller/login',
  forgotPassword: '/forgot-password',

  // Customer
  customer: {
    home: '/app',
    search: '/app/search',
    shop: (shopId = ':shopId') => `/app/shops/${shopId}`,
    product: (productId = ':productId') => `/app/products/${productId}`,
    cart: '/app/cart',
    checkout: '/app/checkout',
    orders: '/app/orders',
    orderDetails: (orderId = ':orderId') => `/app/orders/${orderId}`,
    wishlist: '/app/wishlist',
    profile: '/app/profile',
    editProfile: '/app/profile/edit',
    addresses: '/app/profile/addresses',
    wallet: '/app/wallet',
    notifications: '/app/notifications',
  },

  // Seller
  seller: {
    dashboard: '/seller',
    products: '/seller/products',
    newProduct: '/seller/products/new',
    editProduct: (productId = ':productId') => `/seller/products/${productId}/edit`,
    orders: '/seller/orders',
    orderDetails: (orderId = ':orderId') => `/seller/orders/${orderId}`,
    shopProfile: '/seller/shop-profile',
    subscription: '/seller/subscription',
    notifications: '/seller/notifications',
  },

  // Legal (shared)
  legal: {
    about: '/about',
    contact: '/contact',
    privacy: '/privacy-policy',
    terms: '/terms',
    refund: '/refund-policy',
    cancellation: '/cancellation-policy',
    delivery: '/delivery-policy',
    cookies: '/cookie-policy',
    help: '/help',
    faq: '/faq',
  },

  notFound: '*',
} as const
