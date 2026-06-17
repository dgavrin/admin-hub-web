import { InferType, object, string } from 'yup';

export const loginSchema = object({
  email: string().email('Invalid email address').required('Email is required'),
  password: string().required('Password is required'),
});

export type LoginFormValues = InferType<typeof loginSchema>;

export const loginFormInitialValues: LoginFormValues = {
  email: '',
  password: '',
};
