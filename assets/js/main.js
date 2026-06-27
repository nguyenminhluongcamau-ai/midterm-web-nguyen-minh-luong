// Tạo nút Dark Mode

const btn = document.createElement("button");

btn.id = "themeBtn";

btn.textContent = "🌙";

document.body.appendChild(btn);

// Đổi giao diện

btn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        btn.textContent = "☀️";
    }else{
        btn.textContent = "🌙";
    }

});

// Hiệu ứng khi mở trang

window.addEventListener("load", function(){

    const cards = document.querySelectorAll(".intro,.exercise-list");

    cards.forEach(function(card,index){

        card.style.opacity="0";

        setTimeout(function(){

            card.style.transition="0.8s";
            card.style.opacity="1";

        },index*200);

    });

});