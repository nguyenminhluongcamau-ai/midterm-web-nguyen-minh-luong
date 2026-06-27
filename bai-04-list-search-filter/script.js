const books = [

{

name:"Lập trình C++",

category:"CNTT",

price:"150.000đ",

image:"https://picsum.photos/300/220?1"

},

{

name:"HTML CSS JavaScript",

category:"CNTT",

price:"180.000đ",

image:"https://picsum.photos/300/220?2"

},

{

name:"Đắc Nhân Tâm",

category:"Kỹ năng",

price:"120.000đ",

image:"https://picsum.photos/300/220?3"

},

{

name:"Doraemon",

category:"Truyện",

price:"65.000đ",

image:"https://picsum.photos/300/220?4"

},

{

name:"Toán Cao Cấp",

category:"Giáo trình",

price:"210.000đ",

image:"https://picsum.photos/300/220?5"

},

{

name:"Python Cơ Bản",

category:"CNTT",

price:"170.000đ",

image:"https://picsum.photos/300/220?6"

}

];

const bookList=document.getElementById("bookList");

const searchInput=document.getElementById("searchInput");

const categoryFilter=document.getElementById("categoryFilter");

function renderBooks(data){

bookList.innerHTML="";

if(data.length==0){

bookList.innerHTML="<h2 class='no-result'>Không tìm thấy sách phù hợp</h2>";

return;

}

data.forEach(function(book){

bookList.innerHTML+=`

<div class="card">

<img src="${book.image}">

<h3>${book.name}</h3>

<p>Thể loại: ${book.category}</p>

<p class="price">${book.price}</p>

</div>

`;

});

}

function filterBooks(){

let keyword=searchInput.value.toLowerCase();

let category=categoryFilter.value;

let result=books.filter(function(book){

let matchName=book.name.toLowerCase().includes(keyword);

let matchCategory=category=="all" || book.category==category;

return matchName && matchCategory;

});

renderBooks(result);

}

searchInput.addEventListener("input",filterBooks);

categoryFilter.addEventListener("change",filterBooks);

renderBooks(books);