import { beforeEach, describe, expect, it } from 'vitest';
import { checkLogin, saveDemoLogin } from './auth';

const data = { email: 'dasha@example.com', password: 'DashaHSE', remember: true };

beforeEach(() => localStorage.clear());

describe('Login', () => {
  it('rejects invalid email', () => {
    expect(checkLogin({ ...data, email: 'abc' }, false).field).toBe('email');
  });
  it('rejects a short password', () => {
    expect(checkLogin({ ...data, password: '123' }, true).field).toBe('password');
  });
  it('rejects incorrect credentials', () => {
    expect(checkLogin({ ...data, password: 'wrong123' }, true).type).toBe('error');
  });
  it('accepts correct credentials', () => {
    expect(checkLogin(data, true).type).toBe('success');
    expect(checkLogin(data, true).text).toBe('You signed in successfully!');
  });
  it('saves only the public demo pair', () => {
    saveDemoLogin(data);
    expect(localStorage.getItem('savedEmail')).toBe(data.email);
    expect(localStorage.getItem('savedPassword')).toBe(data.password);
    expect(localStorage.length).toBe(2);
  });
  it('does not save arbitrary credentials', () => {
    saveDemoLogin({ ...data, password: 'real-secret' });
    expect(localStorage.length).toBe(0);
  });
  it('removes remembered demo pair', () => {
    saveDemoLogin(data);
    saveDemoLogin({ ...data, remember: false });
    expect(localStorage.getItem('savedEmail')).toBeNull();
    expect(localStorage.getItem('savedPassword')).toBeNull();
  });
});
