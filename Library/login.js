function login() {
  const role = document.getElementById('role').value;
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const error = document.getElementById('error');

  // Dummy login credentials (later connect with MySQL)
  if (role === 'student' && username === 'student' && password === '123') {
    window.location.href = 'student.html';
  } 
  else if (role === 'admin' && username === 'admin' && password === '123') {
    window.location.href = 'admin.html';
  } 
  else {
    error.textContent = "Invalid login details. Try again!";
  }
}
