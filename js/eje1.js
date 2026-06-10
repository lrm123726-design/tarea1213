var usuarioValido="viva";
var claveValida="12345678";

var loginForm=document.getElementById("loginF");

loginForm.addEventListener("submit",function(event){
        event.preventDefault;
        var usr1=document.getElementById("usr").value;
        var psw1=document.getElementById("psw").value;
        if(usr1==usuarioValido && psw1==claveValida){
            window.location.href="examenfinal/link/bienvenida.html";            
        }
        else{
            alert("Usuario o contraseña incorrectos");
        }
    }
);