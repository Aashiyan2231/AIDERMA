// ---------- LOGIN.JS ----------

// LOGIN FORM
const loginForm = document.getElementById("loginForm");

// SIGNUP FORM
const signupForm = document.getElementById("signupForm");

// ---------- LOGIN ----------
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const userData = JSON.parse(localStorage.getItem("user_" + username));

        if (userData && userData.password === password) {
            localStorage.setItem("username", username);
            // Redirect to chatbot page
            window.location.href = "/chatbot";
        } else {
            alert("❌ Invalid username or password!");
        }
    });
}

// ---------- SIGNUP ----------
if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("signupUsername").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;

        // Prevent duplicate username
        if (localStorage.getItem("user_" + username)) {
            alert("❌ Username already exists! Choose a different one.");
            return;
        }

        // Save user data
        const userData = { username, email, password };
        localStorage.setItem("user_" + username, JSON.stringify(userData));

        alert("✅ Sign-Up successful! Now login with your credentials.");
        // Redirect to login page
        window.location.href = "/";  // Flask login route
    });
}

// ---------- OPTIONAL GUEST LOGIN ----------
const guestBtn = document.getElementById("guestBtn");
if (guestBtn) {
    guestBtn.addEventListener("click", () => {
        localStorage.setItem("username", "guest");
        window.location.href = "/chatbot";
    });
}
