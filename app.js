function makePassword(){

    var length = document.getElementById("len").value;

    if(length == ""){
        show.innerText = "Enter length first";
        return;
    }

    if(length < 0){
        show.innerText = "Negative value not allowed";
        return;
    }

    if(length == 0){
        show.innerText = "Length must be greater than 0";
        return;
    }

    var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

    var password = "";

    for(var i = 0; i < length; i++){

        var randomIndex = Math.floor(Math.random() * chars.length);

        password = password + chars[randomIndex];
    }

    document.getElementById("show").innerText = password;
}
