document.addEventListener('DOMContentLoaded', () => {
  const formUrl = window.location.href.split('?')[0];
  const qrImg = document.getElementById('qr-code');
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=10&data=${encodeURIComponent(formUrl)}`;
  }

  const form = document.getElementById('survey-form');
  const success = document.getElementById('success');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const services = [...form.querySelectorAll('input[name="services"]:checked')].map(c => c.value);
    if (services.length === 0) {
      alert('Please select at least one service.');
      return;
    }

    form.classList.add('hidden');
    success.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
