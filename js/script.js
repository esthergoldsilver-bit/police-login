// ====================================
// SHOW / HIDE PASSWORD
// ====================================

const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {

    togglePassword.addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {

            password.type = "text";

            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        } else {

            password.type = "password";

            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

}


// ====================================
// LOGIN SYSTEM
// ====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username = document.getElementById("username").value.trim();

        const password = document.getElementById("password").value.trim();

        const message = document.getElementById("message");

        const user = JSON.parse(localStorage.getItem("policeUser"));

        if(user == null){

            message.style.color = "red";

            message.innerHTML =
            "No account found. Please create a profile first.";

            return;

        }

        if(username === user.username && password === user.password){

            localStorage.setItem("loggedIn","true");

            localStorage.setItem("officerName",user.fullname);

            window.location.href="dashboard.html";

        }

        else{

            message.style.color="red";

            message.innerHTML="Invalid Username or Password";

        }

    });

}




// ====================================
// CREATE PROFILE SYSTEM
// ====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("message");

        // Check if passwords match
        if (password !== confirmPassword) {

            message.style.color = "red";
            message.innerHTML = "Passwords do not match!";
            return;

        }

        // Check if username already exists
        const users = JSON.parse(localStorage.getItem("policeUsers")) || [];

        const usernameExists = users.some(user => user.username === username);

        if (usernameExists) {

            message.style.color = "red";
            message.innerHTML = "Username already exists!";
            return;

        }

        // Save new user
        users.push({

            fullname,
            email,
            phone,
            username,
            password

        });

        localStorage.setItem("policeUsers", JSON.stringify(users));

        message.style.color = "green";
        message.innerHTML = "Profile created successfully! Redirecting...";

        setTimeout(() => {

            window.location.href = "login.html";

        }, 2000);

    });

}



// ====================================
// RESET PASSWORD SYSTEM
// ====================================

const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {

    forgotForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username = document.getElementById("forgotUsername").value.trim();
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmNewPassword").value;
        const message = document.getElementById("message");

        if(newPassword !== confirmPassword){

            message.style.color = "red";
            message.innerHTML = "Passwords do not match.";
            return;

        }

        let users = JSON.parse(localStorage.getItem("policeUsers")) || [];

        const index = users.findIndex(user => user.username === username);

        if(index === -1){

            message.style.color = "red";
            message.innerHTML = "Username not found.";
            return;

        }

        users[index].password = newPassword;

        localStorage.setItem("policeUsers", JSON.stringify(users));

        message.style.color = "green";
        message.innerHTML = "Password changed successfully!";

        setTimeout(function(){

            window.location.href = "login.html";

        },2000);

    });

}


// ======================================
// DASHBOARD
// ======================================

const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeMessage) {

    const officer = localStorage.getItem("officerName");

    if (!officer) {

        window.location.href = "login.html";

    } else {

        welcomeMessage.innerHTML =
        "Welcome, " + officer;

    }

}

// ======================================
// LOGOUT
// ======================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function(e){

        e.preventDefault();

        localStorage.removeItem("loggedIn");
        localStorage.removeItem("officerName");

        window.location.href = "login.html";

    });

}