const inputTarea = document.getElementById('inputTarea');
const selectPrioridad = document.getElementById('selectPrioridad');
const btnAgregarTarea = document.getElementById('btnAgregarTarea');
const mensajeError = document.getElementById('mensajeError');
const contadorPendientes = document.getElementById('contadorPendientes');
const mensajeHover = document.getElementById('mensajeHover');
const listaTareas = document.getElementById('listaTareas');

const btnFiltroTodas = document.getElementById('filtroTodas');
const btnFiltroPendientes = document.getElementById('filtroPendientes');
const btnFiltroCompletadas = document.getElementById('filtroCompletadas');

let tareas = [];
let filtroActual = 'todas';
let siguienteId = 1;

function renderizarTareas() {
    const pendientes = tareas.filter((tarea) => !tarea.completada).length;
    contadorPendientes.textContent = pendientes;

    const tareasFiltradas = tareas.filter((tarea) => {
        if (filtroActual === 'pendientes') return !tarea.completada;
        if (filtroActual === 'completadas') return tarea.completada;
        return true;
    });

    listaTareas.innerHTML = '';

    tareasFiltradas.forEach((tarea) => {
        const li = document.createElement('li');

        const texto = document.createElement('span');
        texto.textContent = `${tarea.nombre} (${tarea.prioridad}) `;
        if (tarea.completada) {
            texto.classList.add('completada');
        }

        const btnCompletar = document.createElement('button');
        btnCompletar.type = 'button';
        btnCompletar.textContent = tarea.completada ? 'Completada' : 'Completar';
        btnCompletar.disabled = tarea.completada;
        btnCompletar.addEventListener('click', () => {
            tarea.completada = true;
            renderizarTareas();
        });

        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.addEventListener('click', () => {
            tareas = tareas.filter((t) => t.id !== tarea.id);
            mensajeHover.textContent = '';
            renderizarTareas();
        });

        li.addEventListener('mouseenter', () => {
            const estado = tarea.completada ? 'Completada' : 'Pendiente';
            mensajeHover.textContent = `Tarea: "${tarea.nombre}" | Prioridad: ${tarea.prioridad} | Estado: ${estado}`;
        });

        li.addEventListener('mouseleave', () => {
            mensajeHover.textContent = '';
        });

        li.appendChild(texto);
        li.appendChild(btnCompletar);
        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
}

btnAgregarTarea.addEventListener('click', () => {
    const nombre = inputTarea.value.trim();
    const prioridad = selectPrioridad.value;

    if (nombre === '') {
        mensajeError.textContent = 'Escribe una tarea antes de agregarla';
        return;
    }

    mensajeError.textContent = '';
    tareas.push({
        id: siguienteId++,
        nombre,
        prioridad,
        completada: false
    });

    inputTarea.value = '';
    inputTarea.focus();
    renderizarTareas();
});

btnFiltroTodas.addEventListener('click', () => {
    filtroActual = 'todas';
    renderizarTareas();
});

btnFiltroPendientes.addEventListener('click', () => {
    filtroActual = 'pendientes';
    renderizarTareas();
});

btnFiltroCompletadas.addEventListener('click', () => {
    filtroActual = 'completadas';
    renderizarTareas();
});
