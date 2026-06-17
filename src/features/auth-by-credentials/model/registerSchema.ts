import { InferType, object } from 'yup';

import {
  createPasswordConfirmationSchema,
  emailSchema,
  nameSchema,
} from '@shared/validations';

export const registerSchema = object({
  name: nameSchema,
  email: emailSchema,
}).concat(createPasswordConfirmationSchema('password', 'confirmPassword'));

export type RegisterFormValues = InferType<typeof registerSchema>;

export const registerFormInitialValues: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};
