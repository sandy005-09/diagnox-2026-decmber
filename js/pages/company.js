document.addEventListener('DOMContentLoaded', () => {
  const submitBtn = document.getElementById('company-submit');

  if (!submitBtn) return;

  submitBtn.addEventListener('click', async () => {
    const name = document.getElementById('company-name').value.trim();
    const email = document.getElementById('company-email').value.trim();
    const message = document.getElementById('company-message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      const { error } = await window.supabase
        .from('company_contacts')
        .insert([
          {
            name,
            email,
            message
          }
        ]);

      if (error) throw error;

      submitBtn.textContent = 'Sent ✓';

      document.getElementById('company-name').value = '';
      document.getElementById('company-email').value = '';
      document.getElementById('company-message').value = '';

      setTimeout(() => {
        submitBtn.textContent = 'Contact Us';
        submitBtn.disabled = false;
      }, 3000);

    } catch (err) {
      console.error(err);

      submitBtn.textContent = 'Failed';

      setTimeout(() => {
        submitBtn.textContent = 'Contact Us';
        submitBtn.disabled = false;
      }, 3000);
    }
  });
});