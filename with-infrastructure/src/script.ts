import { checkLogin, saveDemoLogin } from './auth';
import type { LoginData, LoginResult } from './auth';

// Проверяем, что элемент действительно найден в HTML.
function element<T extends HTMLElement>(id: string, type: { new (): T }): T {
  const found = document.getElementById(id);
  if (!(found instanceof type)) {
    throw new Error('Element not found: ' + id);
  }
  return found;
}

const email = element('email', HTMLInputElement);
const password = element('password', HTMLInputElement);
const remember = element('remember', HTMLInputElement);
const message = element('message', HTMLParagraphElement);
const show = element('show', HTMLButtonElement);
const form = element('login-form', HTMLFormElement);
const submit = element('submit', HTMLButtonElement);

function showMessage(text: string, type: LoginResult['type']) {
  message.textContent = text;
  message.className = type;
}
function markInvalid(input: HTMLInputElement) {
  input.classList.remove('invalid');
  input.getBoundingClientRect();
  input.classList.add('invalid');
  input.setAttribute('aria-invalid', 'true');
  input.focus();
}
function clearInvalid(input: HTMLInputElement) {
  input.classList.remove('invalid');
  input.removeAttribute('aria-invalid');
}
const savedEmail = localStorage.getItem('savedEmail');
const savedPassword = localStorage.getItem('savedPassword');
if (savedEmail === 'dasha@example.com' && savedPassword === 'DashaHSE') {
  email.value = savedEmail;
  password.value = savedPassword;
  remember.checked = true;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  if (submit.disabled) return;
  clearInvalid(email);
  clearInvalid(password);
  const data: LoginData = {
    email: email.value,
    password: password.value,
    remember: remember.checked,
  };
  const result = checkLogin(data, email.validity.valid);
  if (result.type === 'success') {
    submit.disabled = true;
    submit.textContent = 'Signing in...';
    showMessage('Signing in...', '');
    email.readOnly = true;
    password.readOnly = true;
    remember.disabled = true;
    setTimeout(function () {
      saveDemoLogin(data);
      submit.disabled = false;
      submit.textContent = 'Sign in';
      email.readOnly = false;
      password.readOnly = false;
      remember.disabled = false;
      showMessage(result.text, result.type);
    }, 650);
  } else {
    showMessage(result.text, result.type);
    if (result.field === 'email') markInvalid(email);
    if (result.field === 'password') markInvalid(password);
  }
});
email.addEventListener('input', () => {
  clearInvalid(email);
  showMessage('', '');
});
password.addEventListener('input', () => {
  clearInvalid(password);
  showMessage('', '');
});
remember.addEventListener('change', () => {
  if (!remember.checked) {
    localStorage.removeItem('savedEmail');
    localStorage.removeItem('savedPassword');
  }
});

show.addEventListener('click', () => {
  if (password.type === 'password') {
    password.type = 'text';
    show.textContent = 'Hide';
    show.setAttribute('aria-pressed', 'true');
  } else {
    password.type = 'password';
    show.textContent = 'Show';
    show.setAttribute('aria-pressed', 'false');
  }
});

element('google', HTMLButtonElement).addEventListener('click', () => {
  showMessage('Google sign-in is not connected now', '');
});
element('apple', HTMLButtonElement).addEventListener('click', () => {
  showMessage('Apple sign-in is not connected now', '');
});
element('forgot', HTMLButtonElement).addEventListener('click', () => {
  showMessage('Password recovery is not connected now', '');
});
element('join', HTMLButtonElement).addEventListener('click', () => {
  showMessage('Registration is not connected now', '');
});
// Случайные положение, размер и скорость снежинок.
const flakes = document.querySelectorAll<HTMLElement>('.flake');
for (let i = 0; i < flakes.length; i += 1) {
  const flake = flakes.item(i);
  flake.style.left = Math.round(Math.random() * 95) + '%';
  flake.style.fontSize = 16 + Math.round(Math.random() * 12) + 'px';
  flake.style.animationDuration = 8 + Math.round(Math.random() * 5) + 's';
  flake.style.animationDelay = -Math.round(Math.random() * 8) + 's';
}
