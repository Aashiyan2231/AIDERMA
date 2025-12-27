document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("signupUsername").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    if (localStorage.getItem("user_" + username)) {
        alert("Username already exists");
        return;
    }

    let userData = { username, email, password };
    localStorage.setItem("user_" + username, JSON.stringify(userData));

    alert("Signup Successful! Please Login");
    window.location.href = "/";
});
