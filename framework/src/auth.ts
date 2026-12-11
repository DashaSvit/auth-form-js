export const correctEmail = 'dasha@example.com';
export const correctPassword = 'DashaHSE';

export type LoginData = {
  email: string;
  password: string;
  remember: boolean;
};

export type LoginResult = {
  text: string;
  type: 'error' | 'success' | '';
  field: 'email' | 'password' | '';
};

export function checkLogin(data: LoginData, emailValid: boolean): LoginResult {
  const login = data.email.trim();
  if (!login || !emailValid) {
    return { text: 'Enter a valid email address.', type: 'error', field: 'email' };
  }
  if (data.password.length < 8) {
    return {
      text: 'Password must contain at least 8 characters.',
      type: 'error',
      field: 'password',
    };
  }
  if (login !== correctEmail || data.password !== correctPassword) {
    return { text: 'Incorrect email or password.', type: 'error', field: 'password' };
  }
  return { text: 'You signed in successfully!', type: 'success', field: '' };
}

export function saveDemoLogin(data: LoginData): void {
  if (data.remember && data.email.trim() === correctEmail && data.password === correctPassword) {
    localStorage.setItem('savedEmail', data.email.trim());
    localStorage.setItem('savedPassword', data.password);
  } else {
    localStorage.removeItem('savedEmail');
    localStorage.removeItem('savedPassword');
  }
}
