export const APP_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PRODUCTS: '/products',
  CART: '/view_cart',
  CHECKOUT: '/checkout',
  PAYMENT: '/payment',
  CONTACT_US: '/contact_us',
} as const;

export const APP_TITLES = {
  HOME: /Automation Exercise/i,
  LOGIN: /Automation Exercise - Signup \/ Login/i,
  PRODUCTS: /Automation Exercise - All Products/i,
  CART: /Automation Exercise - Checkout/i,
} as const;

export const APP_MESSAGES = {
  INVALID_LOGIN: 'Your email or password is incorrect!',
  EXISTING_EMAIL: 'Email Address already exist!',
  ADDED_TO_CART: 'Your product has been added to cart.',
  EMPTY_CART: 'Cart is empty!',
  REVIEW_SUCCESS: 'Thank you for your review.',
  SUBSCRIPTION_SUCCESS: 'You have been successfully subscribed!',
  ORDER_CONFIRMED: 'Congratulations! Your order has been confirmed!',
  ACCOUNT_CREATED: 'Account Created!',
  ACCOUNT_DELETED: 'Account Deleted!',
} as const;

export const NAV_ITEMS = [
  'Home',
  'Products',
  'Cart',
  'Signup / Login',
  'Test Cases',
  'API Testing',
  'Video Tutorials',
  'Contact us',
] as const;

export const SEARCH_TERMS = {
  VALID_EXACT: 'Blue Top',
  VALID_PARTIAL: 'Top',
  NON_EXISTENT: 'NonExistentProductXYZ999',
} as const;
