// auth.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const USERS_KEY = "dc_users_v1";

  function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); }
  function setUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    if (!user || !pass){ alert("Enter username and password"); return; }
    const users = getUsers();
    if (!users[user]) {
      users[user] = { password: pass };
      setUsers(users);
      localStorage.setItem("dc_current_user", user);
      alert("Account created locally. You're logged in.");
      window.location.href = "index.html";
      return;
    }
    if (users[user].password === pass){
      localStorage.setItem("dc_current_user", user);
      window.location.href = "index.html";
    } else {
      alert("Incorrect password");
    }
  });
});
