import { faker } from '@faker-js/faker';
import {
  Credentials,
  PaymentTestData,
  ProductReviewData,
  TestUser,
} from '../types/test.types';

const ALLOWED_COUNTRIES = [
  'India',
  'United States',
  'Canada',
  'Australia',
  'Israel',
  'New Zealand',
  'Singapore',
] as const;

export const testDataFactory = {
  createTestUser(): TestUser {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const uniqueSuffix = faker.string.alphanumeric(6).toLowerCase();

    return {
      title: faker.helpers.arrayElement(['Mr', 'Mrs']),
      name: `${firstName} ${lastName}`,
      email: `geminiqa.${firstName.toLowerCase()}.${uniqueSuffix}@example.test`,
      password: faker.internet.password({ length: 12, memorable: false }),
      birthDay: String(faker.number.int({ min: 1, max: 28 })),
      birthMonth: String(faker.number.int({ min: 1, max: 12 })),
      birthYear: String(faker.number.int({ min: 1975, max: 2002 })),
      firstName,
      lastName,
      company: faker.company.name(),
      address1: faker.location.streetAddress(),
      address2: faker.location.secondaryAddress(),
      country: faker.helpers.arrayElement(ALLOWED_COUNTRIES),
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode('#####'),
      mobileNumber: faker.string.numeric(10),
    };
  },

  createInvalidCredentials(): Credentials {
    const uniqueSuffix = faker.string.alphanumeric(8).toLowerCase();
    return {
      email: `invalid.${uniqueSuffix}@example.test`,
      password: faker.internet.password({ length: 12 }),
    };
  },

  createPaymentTestData(): PaymentTestData {
    const futureYear = new Date().getFullYear() + 3;
    return {
      nameOnCard: faker.person.fullName(),
      // Synthetic test card number for sandboxed practice form only
      cardNumber: `411111111111${faker.string.numeric(4)}`,
      cvc: faker.string.numeric(3),
      expiryMonth: String(faker.number.int({ min: 1, max: 12 })).padStart(2, '0'),
      expiryYear: String(futureYear),
    };
  },

  createProductReview(): ProductReviewData {
    return {
      name: faker.person.fullName(),
      email: `reviewer.${faker.string.alphanumeric(6).toLowerCase()}@example.test`,
      review: faker.lorem.sentences(2),
    };
  },
};

export type TestDataFactory = typeof testDataFactory;
