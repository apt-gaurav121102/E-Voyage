const loginform = document.querySelector('form');

loginform.addEventListener('submit', (e)=>{
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users"));

    const validUser = users.find((user) => user.email === email && user.password === password);

    if(validUser){
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify(validUser));
        alert(`Welcome back, ${validUser.username}!`);
        window.location.href='services.html';
    }else{
        alert("Invalid Email & Password!");
    }
});