const imagenPrincipal = document.getElementById('imagenPrincipal');
const tituloImagen = document.getElementById('tituloImagen');
const miniaturas = document.querySelectorAll('.miniatura');

miniaturas.forEach((miniatura) => {
    miniatura.addEventListener('click', () => {
        imagenPrincipal.src = miniatura.src;
        imagenPrincipal.alt = miniatura.alt;
        tituloImagen.textContent = miniatura.dataset.titulo;

        miniaturas.forEach((item) => item.classList.remove('activa'));
        miniatura.classList.add('activa');
    });
});
