let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){
  alert("Please login first!");
  window.location = "index.html";
}

// Fill own profile
document.getElementById("name").value = currentUser.name;
document.getElementById("bio").value = currentUser.bio;
if(currentUser.profilePic){
  document.getElementById("profilePic").src = currentUser.profilePic;
}

// Save profile changes
function saveProfile(){
  currentUser.name = document.getElementById("name").value;
  currentUser.bio = document.getElementById("bio").value;

  let file = document.getElementById("imageUpload").files[0];

  if(file){
    let reader = new FileReader();
    reader.onload = function(){
      currentUser.profilePic = reader.result;
      updateUser();
    }
    reader.readAsDataURL(file);
  } else {
    updateUser();
  }
}

// Update current user in localStorage
function updateUser(){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.map(u => u.email === currentUser.email ? currentUser : u);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  alert("Profile updated");
  displayUsers();
}

// Display all users with clickable cards
function displayUsers(){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const container = document.getElementById("userList");
  container.innerHTML = "";

  users.forEach(u => {
    container.innerHTML += `
      <div class="userCard" onclick="viewProfile('${u.email}')">
        <img src="${u.profilePic||'https://via.placeholder.com/60'}" width="60">
        <h3>${u.name}</h3>
        <p>${u.bio}</p>
      </div>
    `;
  });
}

// Show other user's profile in modal
function viewProfile(email){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email);
  if(!user) return;

  document.getElementById("modalPic").src = user.profilePic || 'https://via.placeholder.com/100';
  document.getElementById("modalName").innerText = user.name;
  document.getElementById("modalBio").innerText = user.bio || "No bio available";
  document.getElementById("profileModal").style.display = "flex";
}

// Close modal
document.getElementById("closeModal").onclick = function(){
  document.getElementById("profileModal").style.display = "none";
}

// Initial load
displayUsers();