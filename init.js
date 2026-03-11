// init.js
if(!localStorage.getItem("users")) {
  const users = [
    {
      name: "Admin",
      email: "admin@school.edu.ph",
      password: "admin123",
      role: "admin",
      bio: "",
      profilePic: ""
    }
  ];
  localStorage.setItem("users", JSON.stringify(users));
}