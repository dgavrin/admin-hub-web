'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

import { useLoginMutation } from '../api/authApi';
import {
  LoginFormValues,
  loginFormInitialValues,
  loginSchema,
} from '../model/loginSchema';

function getErrorMessage(status?: number) {
  switch (status) {
    case 401:
      return 'Invalid email or password';
    case 403:
      return 'Your account is blocked';
    default:
      return 'Something went wrong';
  }
}

export function LoginForm() {
  const router = useRouter();
  const [login, { isLoading: isLoginLoading, error }] = useLoginMutation();

  const {
    formState: { errors, isSubmitting, isValid, isDirty },
    handleSubmit,
    register,
  } = useForm<LoginFormValues>({
    defaultValues: loginFormInitialValues,
    resolver: yupResolver(loginSchema),
    mode: 'onChange',
  });

  const errorStatus = (error as { status?: number })?.status;
  const errorMessage = error ? getErrorMessage(errorStatus) : null;
  const isLoading = isLoginLoading || isSubmitting;

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data).unwrap();
      router.push('/users');
    } catch (error) {
      console.error(error);
    }
  };

  router.prefetch('/users');

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          disabled={isLoading}
          required
          autoComplete="email"
          {...register('email')}
        />
        {errors.email && (
          <Form.Text className="text-danger">{errors.email.message}</Form.Text>
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="password">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          required
          disabled={isLoading}
          autoComplete="current-password"
          {...register('password')}
        />
        {errors.password && (
          <Form.Text className="text-danger">
            {errors.password.message}
          </Form.Text>
        )}
      </Form.Group>
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      <Button
        type="submit"
        variant="primary"
        disabled={isLoading || !isDirty || !isValid}
        className="w-100"
      >
        {isLoading ? <Spinner size="sm" /> : 'Sign in'}
      </Button>
    </Form>
  );
}
