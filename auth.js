// auth.js
function login(){
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if(user){
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location = "dashboard.html";
  } else {
    alert("Invalid login");
  }
}

function logout(){
  localStorage.removeItem("currentUser");
  window.location = "index.html";
}

function showPassword(){
  let p = document.getElementById("password");
  p.type = p.type === "password" ? "text" : "password";
}