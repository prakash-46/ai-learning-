async function login(){

    let input = document.getElementById("loginInput").value.trim();
    let password = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if(input === "" || password === ""){
        msg.innerHTML = "<span class='error'>All fields required</span>";
        return;
    }

    const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ input, password })
    });

    const data = await res.json();

    if(data.message.includes("successful")){
        msg.innerHTML = "<span class='success'>Login Success ✅</span>";

        // Save user info (optional)
        localStorage.setItem("userName", data.user.name);

        setTimeout(()=>{
            window.location.href="dashboard.html";
        },1000);

    } else {
        msg.innerHTML = "<span class='error'>Invalid credentials ❌</span>";
    }
}