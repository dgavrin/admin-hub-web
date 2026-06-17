'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

import { useRegisterMutation } from '../api/authApi';
import {
  RegisterFormValues,
  registerFormInitialValues,
  registerSchema,
} from '../model/registerSchema';

function getErrorMessage(status?: number) {
  switch (status) {
    case 409:
      return 'Email already in use';
    default:
      return 'Something went wrong. Please try again';
  }
}

export function RegisterForm() {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [registerUser, { isLoading: isRegisterLoading, error }] =
    useRegisterMutation();

  const {
    formState: { errors, isSubmitting, isValid, isDirty },
    handleSubmit,
    register,
  } = useForm<RegisterFormValues>({
    defaultValues: registerFormInitialValues,
    resolver: yupResolver(registerSchema),
    mode: 'onChange',
  });

  const errorStatus = (error as { status?: number })?.status;
  const errorMessage = error ? getErrorMessage(errorStatus) : null;
  const isLoading = isRegisterLoading || isSubmitting;

  const onSubmit = async (data: RegisterFormValues) => {
    const { confirmPassword: _, ...restApiData } = data;
    try {
      await registerUser(restApiData).unwrap();
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
    }
  };

  if (isSuccess) {
    return (
      <Alert variant="success">
        Registration successful! Please check your email for verification.
      </Alert>
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3" controlId="name">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          required
          disabled={isLoading}
          autoComplete="name"
          {...register('name')}
        />
        {errors.name && (
          <Form.Text className="text-danger">{errors.name.message}</Form.Text>
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          required
          disabled={isLoading}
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
          autoComplete="new-password"
          {...register('password')}
        />
        {errors.password && (
          <Form.Text className="text-danger">
            {errors.password.message}
          </Form.Text>
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="confirmPassword">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control
          type="password"
          required
          disabled={isLoading}
          autoComplete="new-password"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <Form.Text className="text-danger">
            {errors.confirmPassword.message}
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
        {isLoading ? <Spinner size="sm" /> : 'Register'}
      </Button>
    </Form>
  );
}
