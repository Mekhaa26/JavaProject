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


let productsInCart = JSON.parse(localStorage.getItem("productsInCart")) || [];
let allProduct = document.querySelector(".container3");

function drawCartProducts(products){
    let y = products.map((item, index)=> {
        return `         
        <div class="innerContainer3">
            <div class="imgContainer3">
                <img class="card-img-top" src="${item.imageUrl}" alt="${item.title}">
                <div class="card-body">
                    <h4 class="card-title">${item.title}</h4>
                    <p class="card-text">Price : ${item.price}</p>
                    <i class="fas fa-heart" onclick="toggleFavorite(this)"></i>
                    <a href="#" class="btn" onclick="removeFromCart(${index})">Remove From cart</a>
                </div>
            </div>
        </div>`;
    }).join(""); 
    
    allProduct.innerHTML = y;
    let total = products.reduce((sum, item) => {
        return sum + Number(item.price.replace("$",""));
    }, 0);

 
    let totalContainer = document.querySelector(".container4");
    totalContainer.innerHTML = `
        <div class="totalPrice">
            <h3>Your Price : ${total}$</h3>
        </div>
    `;
}

    // let totalContainer = document.querySelector(".favourite");
    // totalContainer.innerHTML = `
    //     <div class="heart">
    //     <p></p>
    //         <h3>Your Favourite Items</h3>
    //     </div>
    // `;



drawCartProducts(productsInCart);

function removeFromCart(index){
    productsInCart.splice(index, 1);
    localStorage.setItem("productsInCart", JSON.stringify(productsInCart)); 
    drawCartProducts(productsInCart); 
}

/////////////////////////////////////////////////////////////////////////

// let totalContainer = document.querySelector(".favourite");

// // نجيب المفضلات من localStorage
// let favoriteProducts = JSON.parse(localStorage.getItem("favoriteProducts")) || [];
// let favContainer = document.querySelector(".favourite-container");

// function drawFavoriteItems() {
//   if (favoriteProducts.length === 0) {
//     favContainer.innerHTML = "<p>No favorite items yet.</p>";
//     return;
//   }

//   let y = favoriteProducts.map(item => {
//     return `
//       <div class="innerContainer3">
//         <div class="imgContainer3">
//           <img class="card-img-top" src="${item.imageUrl}" alt="${item.title}">
//           <div class="card-body">
//             <h4 class="card-title">${item.title}</h4>
//             <p class="card-text">Price : ${item.price}</p>
//             <a href="#" class="btn" onclick="removeFromFavorites(${item.id})">Remove</a>
//           </div>
//         </div>
//       </div>
//     `;
//   }).join("");

//   favContainer.innerHTML = y;
// }

// drawFavoriteItems();


// دالة عشان تمسح منتج من المفضلة
function removeFromFavorites(id) {
    let favorites = JSON.parse(localStorage.getItem("favoriteProducts")) || [];
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem("favoriteProducts", JSON.stringify(favorites));
    location.reload(); // يعمل ريلود عشان يحدث العرض
}
