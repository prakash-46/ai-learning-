// PLAY SOUND FUNCTION
function playSound(){
    if(localStorage.getItem("sound") === "true"){
        let audio = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
        audio.play();
    }
    function resetSettings(){
    if(confirm("Are you sure to reset all settings?")){
        localStorage.clear();
        location.reload();
    }
}
function togglePassword(){
    let p = document.getElementById("password");
    p.type = (p.type === "password") ? "text" : "password";
}
document.addEventListener("change", function(){
    localStorage.setItem("emailNotify", emailNotify.checked);
    localStorage.setItem("courseNotify", courseNotify.checked);
    localStorage.setItem("autosave", autosave.checked);
    localStorage.setItem("language", language.value);

    document.getElementById("status").innerText = "✔ Saved!";
});
document.querySelectorAll(".sidebar ul li").forEach(li=>{
    if(window.location.href.includes(li.innerText.toLowerCase())){
        li.classList.add("active-link");
    }
});
}