import { InferType, object } from 'yup';

import { emailSchema, passwordSchema } from '@shared/validations';

export const loginSchema = object({
  email: emailSchema,
  password: passwordSchema,
});

export type LoginFormValues = InferType<typeof loginSchema>;

export const loginFormInitialValues: LoginFormValues = {
  email: '',
  password: '',
};
