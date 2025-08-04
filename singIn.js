document.addEventListener("DOMContentLoaded", (e) => {
    document.querySelector("#sendBtn").addEventListener("click", (e)=>{

        let username = document.querySelector("#username1").value.trim()
        let password = document.querySelector("#password1").value.trim()
        console.log(username, password);
        

        users.forEach(user=>{
            if(username == user.username && password == user.password){
                console.log("akkk");
                localStorage.setItem("username", username)
                localStorage.setItem("password", password)
                localStorage.setItem("role", user.role)
                window.location.href ="index.html"
            }
        })
    })

})