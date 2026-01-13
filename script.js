const AUTH_KEY = 'isLoggedIn';
const USER_KEY = 'currentUser';

function checkAuth() {
  if (localStorage.getItem(AUTH_KEY) === 'true') {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || '{}');
    document.querySelector('.container').innerHTML = `
      <div class="form-box">
        <h2>Welcome, ${user.name || 'User'}!</h2>
        <p class="subtitle">You are logged in</p>
        <button class="btn primary" onclick="logout()">Log Out</button>
      </div>
    `;
    showToast(`Welcome back, ${user.name || 'User'}!`, "success");
  }
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(USER_KEY);
  showToast("You've been logged out", "success");
  setTimeout(() => location.reload(), 1200);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button class="toast-close">×</button>
  `;
  
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);

  const timeout = setTimeout(hideToast, 4000);
  
  toast.querySelector('.toast-close').onclick = () => {
    clearTimeout(timeout);
    hideToast();
  };

  function hideToast() {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }
}

function togglePassword(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  
  icon.addEventListener('click', () => {
    if (input.type === 'password') {
      input.type = 'text';
      icon.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
      input.type = 'password';
      icon.innerHTML = '<i class="fas fa-eye"></i>';
    }
  });
}

const validators = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  password: v => v.length >= 8,
  name: v => v.trim().length >= 2
};

function validateField(input, errorEl, validator, message) {
  const valid = validator(input.value.trim());
  errorEl.textContent = valid ? '' : message;
  input.style.borderColor = valid ? '#d1d5db' : '#ef4444';
  return valid;
}

document.getElementById('toRegister')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('loginBox').classList.add('hidden');
  document.getElementById('registerBox').classList.remove('hidden');
});

document.getElementById('toLogin')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('registerBox').classList.add('hidden');
  document.getElementById('loginBox').classList.remove('hidden');
});

togglePassword('loginPassword', 'showLoginPass');
togglePassword('regPassword', 'showRegPass');

document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();

  const emailValid = validateField(
    document.getElementById('loginEmail'),
    document.getElementById('loginEmailError'),
    validators.email,
    "Please enter a valid email"
  );

  const passValid = validateField(
    document.getElementById('loginPassword'),
    document.getElementById('loginPasswordError'),
    validators.password,
    "Password must be at least 8 characters"
  );

  if (emailValid && passValid) {
    const userData = {
      email: document.getElementById('loginEmail').value.trim(),
      name: "User", // In real app you would get this from backend
      lastLogin: new Date().toISOString()
    };

    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    
    showToast("Login successful! 🎉", "success");
    setTimeout(() => location.reload(), 1200);
  } else {
    showToast("Please check the errors", "error");
  }
});

document.getElementById('registerForm')?.addEventListener('submit', e => {
  e.preventDefault();

  const nameValid = validateField(
    document.getElementById('regName'),
    document.getElementById('regNameError'),
    validators.name,
    "Please enter your full name"
  );

  const emailValid = validateField(
    document.getElementById('regEmail'),
    document.getElementById('regEmailError'),
    validators.email,
    "Please enter a valid email"
  );

  const passValid = validateField(
    document.getElementById('regPassword'),
    document.getElementById('regPasswordError'),
    validators.password,
    "Password must be at least 8 characters"
  );

  if (nameValid && emailValid && passValid) {
    const userData = {
      name: document.getElementById('regName').value.trim(),
      email: document.getElementById('regEmail').value.trim(),
      registeredAt: new Date().toISOString()
    };

    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    
    showToast("Account created successfully! 🎉", "success");
    setTimeout(() => location.reload(), 1200);
  } else {
    showToast("Please fix the errors above", "error");
  }
});

window.addEventListener('load', checkAuth);