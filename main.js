AOS.init({ duration: 700, once: true });

function handleSend() {
  var name    = document.getElementById('name');
  var email   = document.getElementById('email');
  var message = document.getElementById('message');
  var success = document.getElementById('successMsg');

  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    alert('Please fill in Name, Email, and Message.');
    return;
  }
  success.classList.remove('d-none');
  name.value    = '';
  email.value   = '';
  document.getElementById('subject').value = '';
  message.value = '';
}