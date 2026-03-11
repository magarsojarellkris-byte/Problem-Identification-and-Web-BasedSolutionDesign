let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser || currentUser.role !== "admin"){
  alert("Access denied");
  window.location = "dashboard.html";
}

// Create user with chosen role
function createStudent(){
  let name = document.getElementById("studentName").value.trim();
  let email = document.getElementById("studentEmail").value.trim();
  let password = document.getElementById("studentPassword").value.trim();
  let role = document.getElementById("studentRole").value;

  if(!name || !email || !password){
    alert("Please fill in all fields");
    return;
  }

  if(!email.endsWith("@school.edu.ph")){
    alert("Email must end with @school.edu.ph");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if(users.find(u => u.email === email)){
    alert("User already exists");
    return;
  }

  users.push({
    name: name,
    email: email,
    password: password,
    role: role,
    bio: "",
    profilePic: ""
  });

  localStorage.setItem("users", JSON.stringify(users));
  displayUsers();

  // Clear input fields
  document.getElementById("studentName").value = "";
  document.getElementById("studentEmail").value = "";
  document.getElementById("studentPassword").value = "";
  document.getElementById("studentRole").value = "student";
}

// Delete user (cannot delete admin)
function deleteUser(i){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if(users[i].role === "admin") return;

  users.splice(i,1);
  localStorage.setItem("users", JSON.stringify(users));
  displayUsers();
}

// Display users (optional filter)
function displayUsers(filter=""){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const container = document.getElementById("userList");
  container.innerHTML = "";

  users
    .filter(u => u.name.toLowerCase().includes(filter) || u.email.toLowerCase().includes(filter))
    .forEach((u,i)=>{
      container.innerHTML += `
        <div class="userCard">
          <h3>${u.name} (${u.role})</h3>
          <p>${u.email}</p>
          ${u.role !== "admin" ? `<button onclick="deleteUser(${i})">Delete</button>` : ""}
        </div>
      `;
    });
}

// Search users as you type
function searchUsers(){
  let query = document.getElementById("userSearch").value.toLowerCase();
  displayUsers(query);
}

// Initial load
displayUsers();