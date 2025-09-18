let logOutBtn = document.querySelector(".logOut")
logOutBtn.addEventListener("click",function(){
    localStorage.clear()
    setTimeout(()=>{
        window.location="login.html"
    },1000)
})

let userInfo = document.querySelector(".userInfo")
let userData = document.querySelector(".user")
let links = document.querySelector(".links")

if (localStorage.getItem("firstname")){
    links.remove()
    userInfo.style.display = "flex"
    userData.innerHTML = localStorage.getItem("firstname")
}

let allProduct = document.querySelector(".container3");

let products = [
    { id: 1, title: "square elegant pure silver", price: "700$", imageUrl: "css/WhatsApp Image 2025-08-23 at 19.39.57_d63f0b36.jpg" },
    { id: 2, title: "black rubber cord plain", price: "800$", imageUrl: "css/IMG-20250823-WA0019.jpg" },
    { id: 3, title: "elegant customized hexagon", price: "1000$", imageUrl: "css/IMG-20250823-WA0021.jpg" },
    { id: 4, title: "zircon stones bracelet", price: "900$", imageUrl: "css/IMG-20250823-WA0014.jpg" },
    { id: 5, title: "black onyx stone ring", price: "500$", imageUrl: "css/IMG-20250823-WA0015.jpg" },
    { id: 6, title: "pure leather bracelet", price: "600$", imageUrl: "css/IMG-20250823-WA0018.jpg" },
    { id: 7, title: "double eye frame bracelet", price: "950$", imageUrl: "css/IMG-20250823-WA0020.jpg" },
    { id: 8, title: "brown tiger eye necklace", price: "1200$", imageUrl: "css/WhatsApp Image 2025-08-23 at 19.40.15_15b569a6.jpg" }
];

function drawItems(){
    let y = products.map((item)=> {
        return `            
        <div class="innerContainer3">
            <div class="imgContainer3">
                <img class="card-img-top" src="${item.imageUrl}" alt="${item.title}">
                <div class="card-body">
                    <h4 class="card-title">${item.title}</h4>
                    <p class="card-text">Price : ${item.price}</p>
                    <i class="fas fa-heart" onclick="toggleFavorite(this, ${item.id})"></i>
                    <a href="#" class="btn" onclick= "check(); toggleCart(${item.id}, this)">Add to Cart</a>
                </div>
            </div>
        </div>`;
    }).join(""); 

    allProduct.innerHTML = y;
}

drawItems();

function check(){
    if(localStorage.getItem("firstname")){
    }else{
        window.location = "register.html"
    }
}


let badge = document.querySelector(".badge")
let cartProductDiv = document.querySelector(".cartsProduct div")

let addedItem = [];
// let addedItem = localStorage.getItem("productsInCart") ? JSON.parse(localStorage.getItem("productsInCart")) : []

if(addedItem){
    addedItem.map(item=>{
        cartProductDiv.innerHTML+=`<p>${item.title}</p>`
    })
    badge.style.display = "block"
    badge.innerHTML = addedItem.length;
}
// //////////////////////////////////////////////////////////////////////////////////////////////


function toggleCart(id, btn) {
  // ندور على المنتج
  let choosenItem = products.find((item) => item.id === id);

  // نشوف هل هو موجود أصلاً في السلة
  let index = addedItem.findIndex((item) => item.id === id);

  if (index === -1) {
    // المنتج مش موجود → نضيفه
    cartProductDiv.innerHTML += `<p id="item-${id}">${choosenItem.title}</p>`;
    addedItem = [...addedItem, choosenItem];
    btn.textContent = "Remove from Cart";   // غير نص الزرار
  } else {
    // المنتج موجود → نشيله
    addedItem.splice(index, 1); // شيل من المصفوفة
    let itemP = document.getElementById(`item-${id}`);
    if (itemP) itemP.remove(); // شيل العنصر من HTML
    btn.textContent = "Add to Cart";       // رجّع نص الزرار
  }

  // خزّن التغييرات في localStorage
  localStorage.setItem("productsInCart", JSON.stringify(addedItem));

  // حدّث عدد المنتجات في البادج
  let cartProductDivLength = document.querySelectorAll(".cartsProduct div p");
  badge.style.display = cartProductDivLength.length > 0 ? "block" : "none";
  badge.innerHTML = cartProductDivLength.length;
}
// //////////////////////////////////////////////////////////////////////////////////////////////



//////////////////////////////////////////////

let shoppingCartIcon = document.querySelector(".shoppingCart")
let cartsProduct = document.querySelector(".cartsProduct")
shoppingCartIcon.addEventListener("click" , openCart)

function openCart(){
    if(cartProductDiv.innerHTML!= ""){
        if(cartsProduct.style.display === "block"){
            cartsProduct.style.display= "none"
        }else{
            cartsProduct.style.display= "block"
        }
    } 
}

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    let query = this.value.toLowerCase(); // النص اللي كتبه المستخدم
    let filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(query)
    );
    
    drawFilteredItems(filteredProducts);
});

function drawFilteredItems(items){
    allProduct.innerHTML = items.map(item => `
        <div class="innerContainer3">
            <div class="imgContainer3">
                <img class="card-img-top" src="${item.imageUrl}" alt="${item.title}">
                <div class="card-body">
                    <h4 class="card-title">${item.title}</h4>
                    <p class="card-text">Price : ${item.price}</p>
                    <i class="fas fa-heart" onclick="toggleFavorite(this, ${item.id})"></i>
                    <a href="#" class="btn" onclick="check(); addToCart(${item.id})">Add to cart</a>
                </div>
            </div>
        </div>
    `).join("");
}

///////////////////////////////////////////////////////

function toggleFavorite(heart, id) {
  // نجيب الـ favoriteProducts من localStorage أو Array فاضية
  let favorites = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

  // نلاقي المنتج اللي المستخدم اختاره
  let choosenItem = products.find((item) => item.id === id);

  // نشوف هل المنتج موجود قبل كده في favorites
  let index = favorites.findIndex((item) => item.id === id);

  if (index === -1) {
    // مش موجود → نضيفه
    favorites.push(choosenItem);
    heart.style.color = "red";
  } else {
    // موجود → نشيله
    favorites.splice(index, 1);
    heart.style.color = "black";
  }

  // نخزن الـ favorites تاني
  localStorage.setItem("favoriteProducts", JSON.stringify(favorites));
}
