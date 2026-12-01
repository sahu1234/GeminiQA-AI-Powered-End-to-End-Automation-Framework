export type UserTitle = 'Mr' | 'Mrs';

export interface TestUser {
  readonly title: UserTitle;
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly birthDay: string;
  readonly birthMonth: string;
  readonly birthYear: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly company: string;
  readonly address1: string;
  readonly address2: string;
  readonly country: string;
  readonly state: string;
  readonly city: string;
  readonly zipcode: string;
  readonly mobileNumber: string;
}

export interface PaymentTestData {
  readonly nameOnCard: string;
  readonly cardNumber: string;
  readonly cvc: string;
  readonly expiryMonth: string;
  readonly expiryYear: string;
}

export interface ProductReviewData {
  readonly name: string;
  readonly email: string;
  readonly review: string;
}

export interface Credentials {
  readonly email: string;
  readonly password: string;
}

export interface CartItemDetails {
  readonly name: string;
  readonly unitPrice: number;
  readonly quantity: number;
  readonly totalPrice: number;
}
