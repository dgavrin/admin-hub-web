'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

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

function getEmailVerificationErrorMessage(code: string | null) {
  switch (code) {
    case 'missing_token':
      return 'Verification token is missing.';
    case 'invalid_or_expired_token':
      return 'Verification link is invalid or expired.';
    case 'server_unreachable':
      return 'Verification service is temporarily unavailable.';
    case 'misconfigured_frontend':
      return 'Application is not configured for email verification.';
    default:
      return 'Email verification failed.';
  }
}

export function LoginForm() {
  const router = useRouter();
  const [verifyMessage, setVerifyMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [login, { isLoading: isLoginLoading, error }] = useLoginMutation();
  const searchParams = useSearchParams();
  const hasHandledVerifyStatusRef = useRef(false);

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

  useEffect(() => {
    if (hasHandledVerifyStatusRef.current) {
      setVerifyMessage(null);
      return;
    }
    const emailVerified = searchParams?.get('emailVerified');
    const emailVerifyError = searchParams?.get('emailVerifyError');
    if (!emailVerified && !emailVerifyError) return;
    hasHandledVerifyStatusRef.current = true;
    if (emailVerified === '1') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVerifyMessage({
        type: 'success',
        text: 'Email verified successfully. You can sign in now.',
      });
    } else {
      setVerifyMessage({
        type: 'error',
        text: getEmailVerificationErrorMessage(emailVerifyError ?? null),
      });
    }
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', '/login');
    }
  }, [searchParams]);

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
      {verifyMessage && (
        <Alert
          variant={verifyMessage.type === 'success' ? 'success' : 'danger'}
        >
          {verifyMessage.text}
        </Alert>
      )}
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
