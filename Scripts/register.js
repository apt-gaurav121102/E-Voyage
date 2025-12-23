const registerform = document.querySelector("form");

registerform.addEventListener("submit", (e)=> {
    e.preventDefault();

    const username = document.querySelector("#username").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();

    if(!username || !email || !password){
        alert("Please enter the required fields");
        return;
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    const passwordPattern =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordPattern.test(password)) {
        alert("Password must be at least 8 characters long, include an uppercase letter, a lowercase letter, a number, and a special character.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userExits = users.some((user) => user.email === email);
    if(userExits){
        alert("This email is already registered! Please Login!!");
        return;
    }

    const newUser = {
        username,
        phone,
        email,
        password
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successfull! You can now Login!");
    window.location.href="login.html";
});
