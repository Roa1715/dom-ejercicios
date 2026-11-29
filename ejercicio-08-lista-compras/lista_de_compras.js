const inputProducto = document.getElementById('addproducto');
const listaProducto = document.getElementById('producto');
const error = document.getElementById('error');
const formulario = document.getElementById('form_lista_compras');

formulario.addEventListener('submit', function(evento){
    evento.preventDefault();

    const lista = inputProducto.value.trim();

    if (inputProducto.value.trim() === "") {
      evento.preventDefault();
      error.style.display = "block";
      inputProducto.style.borderColor = "red";
    } else {
      error.style.display = "none";
      inputProducto.style.borderColor = "";
    }

    if (lista !== ''){
        const nuevalista = document.createElement('li')
        nuevalista.textContent = lista;

        listaProducto.appendChild(nuevalista);


    }

    

    inputProducto.value='';
    inputProducto.focus();

})

inputProducto.addEventListener("input", () => {
    if (inputProducto.value.trim() !== "") {
      error.style.display = "none";
      inputProducto.style.borderColor = "";
    }
  });