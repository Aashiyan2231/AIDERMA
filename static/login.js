document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user_" + username));

    if (user && user.password === password) {
        window.location.href = "/chatbot";
    } else {
        alert("Invalid Login Credentials");
    }
});
