import { createBrowserRouter } from 'react-router-dom'
import { CustomerShell, SellerShell, AuthShell } from '@components/layout'
import { RequireAuth, RequireRole, RedirectIfAuthed } from './RouteGuards'
import { RouteScaffold } from './RouteScaffold'
import { RootRedirect } from './RootRedirect'
import { HomeContainer } from '@features/customer/home/containers/HomeContainer'
import { ShopContainer } from '@features/customer/shop/containers'
import { ProductContainer } from '@features/customer/product/containers'
import { CartContainer } from '@features/customer/cart/containers'
import { CheckoutContainer } from '@features/customer/checkout/containers'
import { OrdersListContainer, OrderDetailsContainer } from '@features/customer/orders/containers'
import { SellerDashboardContainer } from '@features/seller/dashboard/containers'
import { ProductsListContainer, ProductFormContainer } from '@features/seller/products/containers'
import { SellerOrdersListContainer, SellerOrderDetailsContainer } from '@features/seller/orders/containers'
import { ShopProfileContainer } from '@features/seller/shop-profile/containers'
import { WalletContainer } from '@features/customer/wallet/containers'
import { SubscriptionContainer } from '@features/seller/subscription/containers'
import { NotificationsContainer } from '@features/notifications/containers'
import {
  AboutView,
  ContactView,
  PrivacyView,
  TermsView,
  RefundPolicyView,
  CancellationPolicyView,
  DeliveryPolicyView,
  CookiePolicyView,
  HelpCenterView,
  FaqView,
} from '@features/legal/views'
import {
  LoginContainer,
  RegisterCustomerContainer,
  RegisterSellerContainer,
  ForgotPasswordContainer,
} from '@features/auth/containers'
import { ROUTES } from '@config/routes'

export const router = createBrowserRouter([
  // ---- Auth (public, redirects away if already signed in) ----
  {
    element: (
      <RedirectIfAuthed>
        <AuthShell />
      </RedirectIfAuthed>
    ),
    children: [
      { path: ROUTES.login, element: <LoginContainer role="customer" /> },
      { path: ROUTES.registerCustomer, element: <RegisterCustomerContainer /> },
      { path: ROUTES.sellerLogin, element: <LoginContainer role="seller" /> },
      { path: ROUTES.registerSeller, element: <RegisterSellerContainer /> },
      { path: ROUTES.forgotPassword, element: <ForgotPasswordContainer /> },
    ],
  },

  // ---- Customer (requires auth + customer role) ----
  {
    element: (
      <RequireAuth>
        <RequireRole role="customer">
          <CustomerShell />
        </RequireRole>
      </RequireAuth>
    ),
    children: [
      { path: ROUTES.customer.home, element: <HomeContainer /> },
      { path: ROUTES.customer.search, element: <RouteScaffold moduleName="Search" phase="Phase 3" /> },
      { path: ROUTES.customer.shop(), element: <ShopContainer /> },
      { path: ROUTES.customer.product(), element: <ProductContainer /> },
      { path: ROUTES.customer.cart, element: <CartContainer /> },
      { path: ROUTES.customer.checkout, element: <CheckoutContainer /> },
      { path: ROUTES.customer.orders, element: <OrdersListContainer /> },
      { path: ROUTES.customer.orderDetails(), element: <OrderDetailsContainer /> },
      { path: ROUTES.customer.wishlist, element: <RouteScaffold moduleName="Wishlist" phase="Phase 5" /> },
      { path: ROUTES.customer.profile, element: <RouteScaffold moduleName="Customer Profile" phase="Phase 2" /> },
      { path: ROUTES.customer.editProfile, element: <RouteScaffold moduleName="Edit Profile" phase="Phase 2" /> },
      { path: ROUTES.customer.addresses, element: <RouteScaffold moduleName="Addresses" phase="Phase 7" /> },
      { path: ROUTES.customer.wallet, element: <WalletContainer /> },
      { path: ROUTES.customer.notifications, element: <NotificationsContainer /> },
    ],
  },

  // ---- Seller (requires auth + seller role) ----
  {
    element: (
      <RequireAuth>
        <RequireRole role="seller">
          <SellerShell />
        </RequireRole>
      </RequireAuth>
    ),
    children: [
      { path: ROUTES.seller.dashboard, element: <SellerDashboardContainer /> },
      { path: ROUTES.seller.products, element: <ProductsListContainer /> },
      { path: ROUTES.seller.newProduct, element: <ProductFormContainer /> },
      { path: ROUTES.seller.editProduct(), element: <ProductFormContainer /> },
      { path: ROUTES.seller.orders, element: <SellerOrdersListContainer /> },
      { path: ROUTES.seller.orderDetails(), element: <SellerOrderDetailsContainer /> },
      { path: ROUTES.seller.shopProfile, element: <ShopProfileContainer /> },
      { path: ROUTES.seller.subscription, element: <SubscriptionContainer /> },
      { path: ROUTES.seller.notifications, element: <NotificationsContainer /> },
    ],
  },

  // ---- Legal (public, shared) ----
  {
    children: [
      { path: ROUTES.legal.about, element: <AboutView /> },
      { path: ROUTES.legal.contact, element: <ContactView /> },
      { path: ROUTES.legal.privacy, element: <PrivacyView /> },
      { path: ROUTES.legal.terms, element: <TermsView /> },
      { path: ROUTES.legal.refund, element: <RefundPolicyView /> },
      { path: ROUTES.legal.cancellation, element: <CancellationPolicyView /> },
      { path: ROUTES.legal.delivery, element: <DeliveryPolicyView /> },
      { path: ROUTES.legal.cookies, element: <CookiePolicyView /> },
      { path: ROUTES.legal.help, element: <HelpCenterView /> },
      { path: ROUTES.legal.faq, element: <FaqView /> },
    ],
  },

  // ---- Root & fallback ----
  { path: ROUTES.root, element: <RootRedirect /> },
  { path: ROUTES.notFound, element: <RouteScaffold moduleName="404 Not Found" phase="Phase 2" /> },
])
