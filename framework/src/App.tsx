import { useState, useEffect } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { checkLogin, saveDemoLogin, correctEmail, correctPassword } from './auth';
import type { LoginResult } from './auth';

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
};

export function SocialButton({ children, onClick }: ButtonProps) {
  return (
    <button className="social" type="button" onClick={onClick}>
      {children}
    </button>
  );
}

export function LinkButton({ children, onClick }: ButtonProps) {
  return (
    <button className="link" type="button" onClick={onClick}>
      {children}
    </button>
  );
}

type MessageProps = {
  result: LoginResult;
};

export function Message({ result }: MessageProps) {
  return (
    <p id="message" className={result.type} role="status" aria-live="polite">
      {result.text}
    </p>
  );
}

export function App() {
  useEffect(() => {
    const flakes = document.querySelectorAll<HTMLElement>('.flake');

    for (let i = 0; i < flakes.length; i += 1) {
      const flake = flakes.item(i);

      flake.style.left = Math.round(Math.random() * 95) + '%';
      flake.style.fontSize = 16 + Math.round(Math.random() * 12) + 'px';
      flake.style.animationDuration = 8 + Math.round(Math.random() * 5) + 's';
      flake.style.animationDelay = -Math.round(Math.random() * 8) + 's';
    }
  }, []);

  const saved =
    localStorage.getItem('savedEmail') === correctEmail &&
    localStorage.getItem('savedPassword') === correctPassword;

  const [email, setEmail] = useState(saved ? correctEmail : '');
  const [password, setPassword] = useState(saved ? correctPassword : '');
  const [remember, setRemember] = useState(saved);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<LoginResult>({
    text: '',
    type: '',
    field: '',
  });

  function notice(text: string) {
    setResult({ text, type: '', field: '' });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const emailInput = form.elements.namedItem('email');
    const passwordInput = form.elements.namedItem('password');

    if (!(emailInput instanceof HTMLInputElement) || !(passwordInput instanceof HTMLInputElement)) {
      return;
    }

    const data = { email, password, remember };
    const next = checkLogin(data, emailInput.validity.valid);

    if (next.type === 'success') {
      setLoading(true);
      notice('Signing in...');

      setTimeout(function () {
        saveDemoLogin(data);
        setLoading(false);
        setResult(next);
      }, 650);

      return;
    }

    setResult(next);

    if (next.field === 'email' || next.field === 'password') {
      const field = next.field === 'email' ? emailInput : passwordInput;

      if (field.classList.contains('invalid')) {
        field.classList.remove('invalid');
        field.getBoundingClientRect();
        field.classList.add('invalid');
      }

      field.focus();
    }
  }

  return (
    <>
      <div className="snow" aria-hidden="true">
        <span className="flake">❄</span>
        <span className="flake">❅</span>
        <span className="flake">❆</span>
        <span className="flake">❄</span>
        <span className="flake">❅</span>
        <span className="flake">❆</span>
        <span className="flake">❄</span>
        <span className="flake">❅</span>
        <span className="flake">❆</span>
        <span className="flake">❄</span>
        <span className="flake">❅</span>
        <span className="flake">❆</span>
      </div>

      <header>
        <span className="brand">Account</span>
      </header>

      <main>
        <section className="card" aria-labelledby="title">
          <h1 id="title">Sign in</h1>

          <SocialButton onClick={() => notice('Google sign-in is not connected now')}>
            Continue with Google
          </SocialButton>

          <SocialButton onClick={() => notice('Apple sign-in is not connected now')}>
            Sign in with Apple
          </SocialButton>

          <div className="separator">
            <span>or</span>
          </div>

          <form id="login-form" noValidate onSubmit={submit}>
            <label htmlFor="email">Email</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="username"
              required
              readOnly={loading}
              aria-describedby="message"
              aria-invalid={result.field === 'email' ? true : undefined}
              className={result.field === 'email' ? 'invalid' : ''}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                notice('');
              }}
            />

            <label htmlFor="password">Password</label>

            <div className="password-row">
              <input
                id="password"
                name="password"
                type={visible ? 'text' : 'password'}
                placeholder="Password"
                autoComplete="current-password"
                required
                minLength={8}
                readOnly={loading}
                aria-describedby="message"
                aria-invalid={result.field === 'password' ? true : undefined}
                className={result.field === 'password' ? 'invalid' : ''}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  notice('');
                }}
              />

              <button
                id="show"
                className="link show"
                type="button"
                aria-pressed={visible}
                onClick={() => setVisible(!visible)}
              >
                {visible ? 'Hide' : 'Show'}
              </button>
            </div>

            <button
              className="link forgot"
              type="button"
              onClick={() => notice('Password recovery is not connected now')}
            >
              Forgot password?
            </button>

            <label className="remember">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                checked={remember}
                disabled={loading}
                onChange={(event) => {
                  setRemember(event.target.checked);

                  if (!event.target.checked) {
                    localStorage.removeItem('savedEmail');
                    localStorage.removeItem('savedPassword');
                  }
                }}
              />
              Keep me signed in
            </label>

            <button id="submit" className="primary" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <Message result={result} />
        </section>

        <p className="join">
          New here?{' '}
          <LinkButton onClick={() => notice('Registration is not connected now')}>
            Join now
          </LinkButton>
        </p>
      </main>

      <footer>
        <span>Account</span>
        <button className="link" type="button">
          Help
        </button>
        <button className="link" type="button">
          Privacy
        </button>
      </footer>
    </>
  );
}
