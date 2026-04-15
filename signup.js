fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value
    })
})
.then(res => res.json())
.then(data => {
    alert(data.msg);
    window.location.href = "signin.html";
});