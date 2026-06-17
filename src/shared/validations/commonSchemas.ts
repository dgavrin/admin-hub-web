import { ObjectSchema, object, ref, string } from 'yup';

export const emailSchema = string()
  .email('Invalid email address')
  .required('Email is required');

export const passwordSchema = string().required('Password is required');

export const nameSchema = string().required('Name is required');

export function confirmPasswordSchema(referencePasswordField: string) {
  return string()
    .required('Confirm password is required')
    .oneOf([ref(referencePasswordField)], 'Passwords must match');
}

export function createPasswordConfirmationSchema<
  P extends string,
  C extends string,
>(passwordField: P, confirmPasswordField: C) {
  return object({
    [passwordField]: passwordSchema,
    [confirmPasswordField]: confirmPasswordSchema(passwordField),
  }) as ObjectSchema<{ [K in P | C]: string }>;
}
