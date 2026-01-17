function signup() {
  localStorage.setItem("user", email.value);
  window.location.href = "dashboard.html";
}

function login() {
  localStorage.setItem("user", email.value);
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
