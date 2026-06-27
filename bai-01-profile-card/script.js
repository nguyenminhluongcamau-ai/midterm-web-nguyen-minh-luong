const themeBtn = document.getElementById("themeBtn");
const introBtn = document.getElementById("introBtn");
const intro = document.getElementById("intro");

// Đổi giao diện

themeBtn.addEventListener("click",function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeBtn.innerHTML="☀️ Light Mode";

    }else{

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});

// Đổi nội dung giới thiệu

introBtn.addEventListener("click",function(){

    if(intro.innerHTML.includes("learning HTML")){

        intro.innerHTML=
        "I want to become a professional Front-end Developer. I enjoy creating responsive websites and learning new technologies.";

    }else{

        intro.innerHTML=
        "I am learning HTML, CSS and JavaScript. I enjoy building beautiful websites.";

    }

});