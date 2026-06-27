

const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", function () {

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    if (name === "") {
        alert("Vui lòng nhập họ và tên!");
        return;
    }

    if (phone === "") {
        alert("Vui lòng nhập số điện thoại!");
        return;
    }

    if (phone.length < 10 || isNaN(phone)) {
        alert("Số điện thoại không hợp lệ!");
        return;
    }

    alert(
        "🎉 Đặt bàn thành công!\n\n" +
        "Khách hàng: " + name +
        "\nSố điện thoại: " + phone +
        "\n\nMoon Coffee sẽ liên hệ với bạn trong thời gian sớm nhất."
    );

    // Xóa dữ liệu sau khi đăng ký
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
});



let soLanNhan = 0;

const btnDatBan = document.querySelector(".btn-warning");

btnDatBan.addEventListener("click", function () {

    soLanNhan++;

    console.log("Số lượt quan tâm: " + soLanNhan);

});




const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform = "translateY(0px)";

    });

});




window.onload = function(){

    console.log("Chào mừng bạn đến với Moon Coffee!");

};