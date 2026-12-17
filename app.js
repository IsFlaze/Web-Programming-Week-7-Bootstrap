const tabButtons = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    authForms.forEach((form) => form.classList.toggle('active', form.id === button.dataset.form));
  });
});

document.querySelectorAll('.auth-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = form.querySelector('.auth-feedback');
    if (!form.reportValidity()) return;
    feedback.textContent = form.id === 'loginForm'
      ? 'Form masuk siap digunakan. Hubungkan ke layanan akun untuk mengaktifkan login.'
      : 'Form pendaftaran siap digunakan. Hubungkan ke layanan akun untuk membuat akun.';
  });
  form.addEventListener('input', () => {
    const feedback = form.querySelector('.auth-feedback');
    if (feedback) feedback.textContent = '';
  });
});

document.querySelector('#forgotLink').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('#loginForm .auth-feedback').textContent = 'Fitur reset kata sandi dapat dihubungkan ke layanan akun.';
});

document.querySelector('#newsletterForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.querySelector('#newsletterFeedback').textContent = 'Terima kasih! Emailmu sudah tercatat untuk demo ini.';
  form.reset();
});
