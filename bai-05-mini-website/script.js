const btn=document.getElementById("interestBtn");

let count=0;

btn.addEventListener("click",function(){

count++;

alert("Cảm ơn bạn đã quan tâm!\nSố lượt quan tâm: "+count);

});



const form=document.getElementById("contactForm");

form.addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name==""||email==""||message==""){

alert("Vui lòng nhập đầy đủ thông tin.");

return;

}

if(!email.includes("@")||!email.includes(".")){

alert("Email không hợp lệ.");

return;

}

alert("Gửi liên hệ thành công!");

form.reset();

});