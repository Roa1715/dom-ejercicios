const formulario = document.getElementById('formRegistro');
const inputNombre = document.getElementById('nombre');
const inputCorreo = document.getElementById('correo');
const inputEdad = document.getElementById('edad');

const errorNombre = document.getElementById('errorNombre');
const errorCorreo = document.getElementById('errorCorreo');
const errorEdad = document.getElementById('errorEdad');
const mensajeExito = document.getElementById('mensajeExito');

function mostrarError(input, contenedorError, mensaje) {
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
    contenedorError.textContent = mensaje;
}

function limpiarError(input, contenedorError) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    contenedorError.textContent = '';
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = inputNombre.value.trim();
    const correo = inputCorreo.value.trim();
    const edadTexto = inputEdad.value.trim();
    const edad = Number(edadTexto);

    let esValido = true;

    // 1. Validar nombre
    if (nombre === '') {
        mostrarError(inputNombre, errorNombre, 'El nombre no puede estar vacío');
        esValido = false;
    } else {
        limpiarError(inputNombre, errorNombre);
    }

    // 2. Validar correo
    if (correo === '') {
        mostrarError(inputCorreo, errorCorreo, 'El correo no puede estar vacío');
        esValido = false;
    } else if (!correo.includes('@')) {
        mostrarError(inputCorreo, errorCorreo, 'Escribe un correo válido');
        esValido = false;
    } else {
        limpiarError(inputCorreo, errorCorreo);
    }

    // 3. Validar edad
    if (edadTexto === '') {
        mostrarError(inputEdad, errorEdad, 'La edad no puede estar vacía');
        esValido = false;
    } else if (isNaN(edad) || edad < 18) {
        mostrarError(inputEdad, errorEdad, 'Debes ser mayor o igual a 18 años');
        esValido = false;
    } else {
        limpiarError(inputEdad, errorEdad);
    }

    // 4. Mostrar u ocultar mensaje de éxito
    if (esValido) {
        mensajeExito.classList.remove('d-none');
    } else {
        mensajeExito.classList.add('d-none');
    }
});
