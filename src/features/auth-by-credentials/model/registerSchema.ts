import { InferType, object } from 'yup';

import { emailSchema, nameSchema } from '@shared/validations';
import { createPasswordConfirmationSchema } from '@shared/validations/commonSchemas';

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
