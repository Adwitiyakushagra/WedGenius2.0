document.getElementById('booking').addEventListener('submit', function(e){
  e.preventDefault();
  const form = e.target;
  const data = {name: form.name.value, email: form.email.value, date: form.date.value, notes: form.notes.value};
  // Demo behavior: store in localStorage and show a confirmation
  let requests = JSON.parse(localStorage.getItem('wg_requests') || '[]');
  requests.push({timestamp:new Date().toISOString(), ...data});
  localStorage.setItem('wg_requests', JSON.stringify(requests));
  document.getElementById('form-msg').textContent = 'Request received — we will contact you soon (demo).';
  form.reset();
});
document.getElementById('clear').addEventListener('click', function(){ document.getElementById('booking').reset(); document.getElementById('form-msg').textContent=''; });
