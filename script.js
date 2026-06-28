const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggle.textContent="☀️ Light Mode";
    }else{
        toggle.textContent="🌙 Dark Mode";
    }

});