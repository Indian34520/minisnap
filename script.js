// 🔐 Benutzerkonten (du kannst später mehr hinzufügen)
const users = {
  "LijoDEV": "buddy260313",
  "EliasVD": "123456789101112",
  "Fred": "YoMama",
  "Vale": "Rocky"
};
// 🟢 Login-Funktion
function loginUser() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error");
  if (users[username] && users[username] === password) {
    // Speichere den eingeloggten Benutzer im Browser
    localStorage.setItem("loggedInUser", username);
    // Weiterleiten zur Hauptseite
    window.location.href = "index.html";
  } else {
    // Fehler anzeigen
    errorMsg.textContent = "❌ Benutzername oder Passwort falsch!";
  }
}
// 🟠 Prüfen, ob jemand eingeloggt ist (für index.html)
function checkLogin() {
  const user = localStorage.getItem("loggedInUser");
  if (!user) {
    window.location.href = "login.html";
  } else {
    const welcome = document.getElementById("welcome");
    if (welcome) welcome.textContent = "👋 Willkommen, " + user + "!";
  }
}
// 🔴 Logout-Funktion
function logoutUser() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}