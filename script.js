//seleccionar el formulario
const formulario= document.querySelector("#formulario")
if (formulario){
    formulario.addEventListener("submit",
       (event) =>{

      
    event.preventDefault()
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;
    const mensaje = document.getElementById("mensaje").value;

    //imprimir los valores por consola
    console.log("nombre", nombre);
    console.log("correo", correo);
    console.log("telefono", telefono);
    console.log("mensaje", mensaje);

    alert("Hola" +nombre+
        "tu corre es:" +correo+  
        "tu motivo de contacto es:", mensaje
    )
    
   
      
 })
}
else {
    console.error("no se pudo encontrar el formulario con el id contacto");
} 