function Login(){
    let email = document.getElementById("email").value;
    let passwd = document.getElementById("password").value;


    let arr = new Array()

    arr = JSON.parse(localStorage.getItem("user")) ? JSON.parse(localStorage.getItem("user")): [];


    if(
        arr.some((val)=>{
        return val.mail_id == email && val.password == passwd; 
    })
){
    alert("Login Succesful")
    window.location.href = "index.html";
}else{
    alert("Login failed")
}



}