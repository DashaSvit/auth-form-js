import { beforeEach, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App, SocialButton } from './App';
import { vi } from 'vitest';

beforeEach(() => localStorage.clear());

it('renders and handles a social button', async () => {
  const click = vi.fn();
  render(<SocialButton onClick={click}>Google</SocialButton>);
  await userEvent.click(screen.getByRole('button', { name: 'Google' }));
  expect(click).toHaveBeenCalledOnce();
});

it('validates empty email', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(screen.getByRole('status')).toHaveTextContent('Enter a valid email address.');
});

it('shows and hides the password', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Show' }));
  expect(screen.getByLabelText('Password', { exact: true })).toHaveAttribute('type', 'text');
  await userEvent.click(screen.getByRole('button', { name: 'Hide' }));
  expect(screen.getByLabelText('Password', { exact: true })).toHaveAttribute('type', 'password');
});

it('signs in and remembers the demo pair', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText('Email', { exact: true }), 'dasha@example.com');
  await user.type(screen.getByLabelText('Password', { exact: true }), 'DashaHSE');
  await user.click(screen.getByRole('checkbox'));
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(screen.getByRole('button', { name: 'Signing in...' })).toBeDisabled();
  await waitFor(() =>
    expect(screen.getByRole('status')).toHaveTextContent(/^You signed in successfully!$/),
  );
  expect(localStorage.getItem('savedEmail')).toBe('dasha@example.com');
  expect(localStorage.getItem('savedPassword')).toBe('DashaHSE');
  expect(localStorage.length).toBe(2);
});

it('restores remembered demo pair', () => {
  localStorage.setItem('savedEmail', 'dasha@example.com');
  localStorage.setItem('savedPassword', 'DashaHSE');
  render(<App />);
  expect(screen.getByLabelText('Email', { exact: true })).toHaveValue('dasha@example.com');
  expect(screen.getByLabelText('Password', { exact: true })).toHaveValue('DashaHSE');
  expect(screen.getByRole('checkbox')).toBeChecked();
});

it('shows exact messages for unconnected services', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Continue with Google' }));
  expect(screen.getByRole('status')).toHaveTextContent('Google sign-in is not connected now');
  await user.click(screen.getByRole('button', { name: 'Sign in with Apple' }));
  expect(screen.getByRole('status')).toHaveTextContent('Apple sign-in is not connected now');
  await user.click(screen.getByRole('button', { name: 'Join now' }));
  expect(screen.getByRole('status')).toHaveTextContent('Registration is not connected now');
});
