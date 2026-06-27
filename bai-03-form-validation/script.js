const form = document.getElementById("registerForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    clearError();

    let isValid = true;

    let fullName = document.getElementById("fullName").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    let agree = document.getElementById("agree").checked;



    if (fullName == "") {

        showError("fullName", "Không được để trống họ tên");

        isValid = false;

    } else {

        showSuccess("fullName");

    }



    if (email == "" || !email.includes("@") || !email.includes(".")) {

        showError("email", "Email không hợp lệ");

        isValid = false;

    } else {

        showSuccess("email");

    }



    if (phone == "") {

        showError("phone", "Chưa nhập số điện thoại");

        isValid = false;

    } else {

        showSuccess("phone");

    }



    if (password.length < 6) {

        showError("password", "Mật khẩu phải từ 6 ký tự");

        isValid = false;

    } else {

        showSuccess("password");

    }



    if (confirmPassword != password) {

        showError("confirmPassword", "Mật khẩu nhập lại không đúng");

        isValid = false;

    } else {

        showSuccess("confirmPassword");

    }



    if (!agree) {

        document.getElementById("agreeError").innerHTML = "Bạn phải đồng ý điều khoản";

        isValid = false;

    }



    if (isValid) {

        alert("🎉 Đăng ký thành công!");

        form.reset();

        document.querySelectorAll("input").forEach(function(item){

            item.classList.remove("success");

        });

    }

});



function showError(id, message) {

    document.getElementById(id + "Error").innerHTML = message;

    document.getElementById(id).classList.add("error");

}



function showSuccess(id) {

    document.getElementById(id).classList.remove("error");

    document.getElementById(id).classList.add("success");

}



function clearError() {

    let errors = document.querySelectorAll("small");



    errors.forEach(function (item) {

        item.innerHTML = "";

    });



    document.querySelectorAll("input").forEach(function (item) {

        item.classList.remove("error");

        item.classList.remove("success");

    });

}