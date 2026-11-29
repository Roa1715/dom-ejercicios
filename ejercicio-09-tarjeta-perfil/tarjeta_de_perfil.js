const inputNombre = document.getElementById('Nombre');
const inputProfesion = document.getElementById('Profesion');
const inputUrl = document.getElementById('Url_img');
const textoNombre = document.getElementById('texto_Nombre');
const textoProfesion = document.getElementById('texto_Profesion');
const url_img = document.getElementById('img');

const imagenOriginal = url_img.src;

inputNombre.addEventListener('input',()=>{
    textoNombre.textContent = inputNombre.value;
})

inputProfesion.addEventListener('input',()=>{
    textoProfesion.textContent = inputProfesion.value;
})

inputUrl.addEventListener('input',()=>{
   if (inputUrl.value.trim() === '') {
        url_img.src = imagenOriginal;
    } else {
        url_img.src = inputUrl.value.trim();
    }
    
})
url_img.addEventListener('error', () => {
    url_img.src = imagenOriginal;
});
