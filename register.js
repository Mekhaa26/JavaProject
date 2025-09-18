let firstname = document.querySelector(".firstname")
let lastname = document.querySelector(".lastname")
let email = document.querySelector(".email")
let password = document.querySelector(".password")
let registerBtn = document.querySelector(".sign_up")

registerBtn.addEventListener("click", function(r){
    r.preventDefault()
    if (firstname.value === "" || lastname.value === "" || email.value === ""|| password.value === ""){
        alert("Please Fill The Data")
    }else{
        localStorage.setItem("firstname" , firstname.value)
        localStorage.setItem("lastname" ,  lastname.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)

        setTimeout(()=>{
            alert("Account done")
            window.location = "login.html"
        } , 1000)
    }    
})