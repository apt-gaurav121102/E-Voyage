document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logoutBtn");
    const loginLink = document.getElementById("loginLink");
    const welcomeUser = document.getElementById("welcomeUser");
    const loginMessage = document.getElementById('login-msg');

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (isLoggedIn === "true" && currentUser) {
        if (logoutBtn) logoutBtn.style.display = "inline-block";
        if (loginLink) loginLink.style.display = "none";
        if(loginMessage) loginMessage.style.display = "none";

        if(welcomeUser){
            welcomeUser.textContent = `Welcome, ${currentUser.username}!`;
            welcomeUser.style.fontWeight = "600";
            welcomeUser.style.fontSize = "20px"
            welcomeUser.style.marginLeft = "20px";
        }

    } else {
        if (logoutBtn) logoutBtn.style.display = "none";
        if (loginLink) loginLink.style.display = "inline-block";
        if(welcomeUser) welcomeUser.textContent = "";
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            const confirmLogout = confirm("Are you sure you want to logout?");
            if (confirmLogout) {
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("currentUser");
                alert("You have been logged out successfully!");
                window.location.href = "login.html";
            }
        });
    }
});