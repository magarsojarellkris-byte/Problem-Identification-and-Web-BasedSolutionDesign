let user = JSON.parse(localStorage.getItem("currentUser"));

if(!user){
  alert("Please login first!");
  window.location = "index.html";
}

// Hide admin link for non-admins
const adminLink = document.getElementById("adminLink");
if(adminLink && user.role !== "admin") adminLink.style.display = "none";

// Admin can post announcements
if(user.role === "admin"){
  const adminPostDiv = document.getElementById("adminPost");
  if(adminPostDiv){
    adminPostDiv.innerHTML = `
      <input id="title" placeholder="Announcement Title">
      <textarea id="message" placeholder="Message"></textarea>
      <button onclick="addAnnouncement()">Post</button>
    `;
  }
}

// Bad words filter
const badWords = ["idiot","stupid","damn","gago","gaga","yot","linti"];

function addAnnouncement(){
  const title = document.getElementById("title").value.trim();
  const message = document.getElementById("message").value.trim();

  if(!title || !message){
    alert("Enter title and message");
    return;
  }

  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  announcements.unshift({
    title,
    message,
    date: new Date().toLocaleString(),
    postedBy: user.name,
    comments: []
  });

  localStorage.setItem("announcements", JSON.stringify(announcements));
  displayAnnouncements();
}

// Delete announcement (admin only)
function deleteAnnouncement(i){
  if(user.role !== "admin") return;

  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements.splice(i,1);
  localStorage.setItem("announcements", JSON.stringify(announcements));
  displayAnnouncements();
}

// Add comment with bad word filter
function addComment(aIndex){
  const input = document.getElementById("commentInput"+aIndex);
  const msg = input.value.trim();
  if(!msg) return;

  for(let w of badWords){
    if(msg.toLowerCase().includes(w)){
      alert("Your comment contains inappropriate language!");
      return;
    }
  }

  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements[aIndex].comments.push({
    user: user.name,
    message: msg,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("announcements", JSON.stringify(announcements));
  input.value = "";
  displayAnnouncements();
}

// Delete comment (admin only)
function deleteComment(aIndex, cIndex){
  if(user.role !== "admin") return;

  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements[aIndex].comments.splice(cIndex,1);
  localStorage.setItem("announcements", JSON.stringify(announcements));
  displayAnnouncements();
}

// Display announcements with optional search filter
function displayAnnouncements(filter=""){
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  const container = document.getElementById("announcementList");
  container.innerHTML = "";

  announcements
    .filter(a => a.title.toLowerCase().includes(filter) || a.message.toLowerCase().includes(filter))
    .forEach((a,i) => {
      container.innerHTML += `
        <div class="announcement">
          <h3>${a.title}</h3>
          <p>${a.message}</p>
          <small>${a.postedBy} | ${a.date}</small>
          ${user.role==="admin" ? `<br><button onclick="deleteAnnouncement(${i})">Delete Announcement</button>`:""}
          <hr>
          <h4>Comments</h4>
          <div id="comments${i}">
            ${a.comments.map((c, ci) => `<p><strong>${c.user}:</strong> ${c.message} <small>${c.date}</small>
              ${user.role==="admin" ? `<button onclick="deleteComment(${i},${ci})">Delete</button>` : ""}
            </p>`).join('')}
          </div>
          <input type="text" id="commentInput${i}" placeholder="Add a comment">
          <button onclick="addComment(${i})">Post Comment</button>
        </div>
      `;
    });
}

// Search announcements in real-time
function searchAnnouncements(){
  const query = document.getElementById("announcementSearch").value.toLowerCase();
  displayAnnouncements(query);
}

// Initial load
displayAnnouncements();