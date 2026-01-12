function validateForm(){

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("number").value;
    

    if(username.trim()===""){
        alert("username cannot be blank");
        return false;
    }

    if(email.trim()===""){
        alert("email cannot be blank");
        return false;
    }

    if(phone.trim()===""){
        alert("number cannot be blank");
        return false;
    }

    alert("Form submitted successfully");
    window.location.href = "profile.html";
    // return true;


}

document.getElementById("email").addEventListener("input",function(){
    if (!this.value.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.]+\.[a-z]{2,8}$/))

        {
        this.style.border= "2px solid red";
        } 
    else{
        this.style.border="2px solid green";
    }
})


document.getElementById("number").addEventListener("input",function(){
    if (!this.value.match(/^[6789]\d{9}$/))
    {
        this.style.border="3px solid red";
    }else{
        this.style.border="3px solid green";
    }
})




















































































