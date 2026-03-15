const boton = document.getElementById("btnIngresar");
const mensaje = document.getElementById("mensaje");
const rosaContainer = document.getElementById("rosa-container");


const btnRegistrar = document.getElementById("btnRegistrar");
const registro = document.getElementById("registro");
const login = document.getElementById("login");

const btnVolver = document.getElementById("btnVolver");
btnVolver.addEventListener("click", function() {
    registro.style.display = "none";
    login.style.display = "block";

});
//formulario del registro
btnRegistrar.addEventListener("click", function(){

    login.style.display = "none";
    registro.style.display = "block";

});


//registro nuevo usuario
document.getElementById("registrar").addEventListener("click", function() {

    const usuario = document.getElementById("nuevoNombre").value;
    const password = document.getElementById("nuevaContraseña").value;

    if (usuario == "" || password == "") {
        alert("Tienes que llenar todos los campos");
        return;
    }

    fetch("http://localhost:3000/registro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: usuario,
            password: password
        })
    })
    .then(res => {
   
        if (!res.ok) {
            return res.json().then(data => {
                throw new Error(data.mensaje); 
            });
        }
        return res.json(); 
    })
    .then(data => {
  
        alert("Éxito: " + data.mensaje);

        document.getElementById("nuevoNombre").value = "";
        document.getElementById("nuevaContraseña").value = "";

        //regresa al login
        registro.style.display = "none";
        login.style.display = "block";
    })
    .catch(error => {
     
        alert("Error: " + error.message);
    });
});

//inicio 
boton.addEventListener("click", function() {

    var usuario = document.getElementById("usuario").value;
    var password = document.getElementById("password").value;

    if(usuario =="" || password ==""){
        mensaje.style.color = " red";
        alert("por favor llena todos los campos");
        return;
    }

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario: usuario,
            password: password
        })
    })

    .then(res => res.json())
    .then(data => {
        
        

        if(data.mensaje === "correcto"){

            mensaje.style.color = "blue";
            mensaje.textContent = "Bienvenido " + usuario;

            rosaContainer.innerHTML = "";

            const rosa = document.createElement("div");
            rosa.innerHTML = "✨";
            rosa.classList.add("animar-rosa");

            rosaContainer.appendChild(rosa);

            document.getElementById("usuario").value = "";
            document.getElementById("password").value = "";

        }else{

            mensaje.style.color = "orange";
            mensaje.textContent = "Usuario incorrecto";
            rosaContainer.innerHTML ="";

        }

    });

});