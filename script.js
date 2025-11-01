//Seleccion de los elementos
const titulo = document.querySelector(".titulo");
const descripcion = document.querySelector('.descripcion');
const imagen = document.querySelector('.imagen-producto');
const btnInfo = document.querySelector('#btn-info');
const btnCambiar = document.querySelector('#btn-cambiar');
const btnDestacar = document.querySelector('#btn-destacar');
const card = document.querySelector('.card');

//Evento: Mostrar informacion
btnInfo.addEventListener('click',()=>{
   descripcion.textContent = 'Producto 100% nuevo, disponibilidad en varios colores'
   titulo.style.color = '#007bff'
})

//Evento de cambiar imagen: 
btnCambiar.addEventListener('click',()=>{
  imagen.src = 'https://images.pexels.com/photos/22434780/pexels-photo-22434780.jpeg?auto=compress&fit=crop&w=400&h=250'
  imagen.alt = 'Imagen actualizada'  
})

//Evento de destacar: 
btnDestacar.addEventListener('click',()=>{
    card.classList.toggle('destacada');

//encadenamiento
titulo.textContent= card.classList.contains('destacada')
? 'Producto destacado'
: 'Cartera Ejecutiva';
});