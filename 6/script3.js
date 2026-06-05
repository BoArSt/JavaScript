document.getElementById('Form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  let name = document.getElementById('name');
  let phone = document.getElementById('phone');
  let email = document.getElementById('email');

  name.classList.remove('error');
  phone.classList.remove('error');
  email.classList.remove('error');

  if (name.value.trim() === '') {
      name.classList.add('error');
      return;
  }

  if (phone.value.trim() === '' && email.value.trim() === '') {
      phone.classList.add('error');
      email.classList.add('error');
      return;
  }

  alert('Form submitted successfully!');
});