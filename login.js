let password = document.querySelector(".password")
let email = document.querySelector(".email")
let loginBtn = document.querySelector(".sign_in")

let getPassword = localStorage.getItem("password")
let getEmail = localStorage.getItem("email")

loginBtn.addEventListener("click" , function(r){
    r.preventDefault()
    if (password.value === "" || email.value === ""){
        alert("Please Fill The Data")
    }else{
        if(getPassword && getPassword.trim() === password.value && getEmail && getEmail.trim() === email.value){
                        setTimeout(()=>{
                window.location = "index.html"
        }, 1000)
    }else{
        alert("There is something wrong")
    }
        }
})
