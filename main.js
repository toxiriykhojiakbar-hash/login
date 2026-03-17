const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    
    if (fullName === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Iltimos, barcha maydonlarni to‘ldiring!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Parollar mos emas!");
        return;
    }

    
    window.location.href = "index.html";
});