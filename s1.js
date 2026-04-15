// LOAD
document.getElementById("soundToggle").checked = localStorage.getItem("sound")==="true";

// SAVE
document.getElementById("soundToggle").addEventListener("change", function(){
    localStorage.setItem("sound", this.checked);
});