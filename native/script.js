const email = document.getElementById('email');
const password = document.getElementById('password');
const remember = document.getElementById('remember');
const message = document.getElementById('message');
const show = document.getElementById('show');
const form = document.getElementById('login-form');
const submit = document.getElementById('submit');

// Вход в аккаунт.
const correctEmail = 'dasha@example.com';
const correctPassword = 'DashaHSE';

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function markInvalid(input) {
  input.classList.remove('invalid');
  // Чтение размера перезапускает анимацию при повторной ошибке.
  input.getBoundingClientRect();
  input.classList.add('invalid');
  input.setAttribute('aria-invalid', 'true');
  input.focus();
}

function clearInvalid(input) {
  input.classList.remove('invalid');
  input.removeAttribute('aria-invalid');
}

// Сохраняем только заранее известную учебную пару, не реальные пароли.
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

  const login = email.value.trim();
  const pass = password.value;

  if (!login || !email.validity.valid) {
    showMessage('Enter a valid email address.', 'error');
    markInvalid(email);
    return;
  }
  if (pass.length < 8) {
    showMessage('Password must contain at least 8 characters.', 'error');
    markInvalid(password);
    return;
  }
  if (login !== correctEmail || pass !== correctPassword) {
    showMessage('Incorrect email or password.', 'error');
    markInvalid(password);
    return;
  }
  // имитация загрузки.
  submit.disabled = true;
  submit.textContent = 'Signing in...';
  showMessage('Signing in...', '');
  email.readOnly = true;
  password.readOnly = true;
  remember.disabled = true;
  setTimeout(function () {
    if (remember.checked) {
      localStorage.setItem('savedEmail', login);
      localStorage.setItem('savedPassword', pass);
    } else {
      localStorage.removeItem('savedEmail');
      localStorage.removeItem('savedPassword');
    }
    submit.disabled = false;
    submit.textContent = 'Sign in';
    email.readOnly = false;
    password.readOnly = false;
    remember.disabled = false;
    showMessage('You signed in successfully!', 'success');
  }, 650);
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

document.getElementById('google').addEventListener('click', () => {
  showMessage('Google sign-in is not connected now', '');
});
document.getElementById('apple').addEventListener('click', () => {
  showMessage('Apple sign-in is not connected now', '');
});
document.getElementById('forgot').addEventListener('click', () => {
  showMessage('Password recovery is not connected now', '');
});
document.getElementById('join').addEventListener('click', () => {
  showMessage('Registration is not connected now', '');
});


// Случайные положение, размер и скорость снежинок.
const flakes = document.querySelectorAll('.flake');
for (let i = 0; i < flakes.length; i += 1) {
  const flake = flakes.item(i);
  flake.style.left = Math.round(Math.random() * 95) + '%';
  flake.style.fontSize = 16 + Math.round(Math.random() * 12) + 'px';
  flake.style.animationDuration = 8 + Math.round(Math.random() * 5) + 's';
  flake.style.animationDelay = -Math.round(Math.random() * 8) + 's';
}
