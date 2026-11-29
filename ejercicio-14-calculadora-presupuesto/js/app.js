const inputPresupuesto = document.getElementById('presupuestoInicial');
const inputNombreGasto = document.getElementById('nombreGasto');
const inputValorGasto = document.getElementById('valorGasto');
const btnAgregarGasto = document.getElementById('btnAgregarGasto');
const mensajeError = document.getElementById('mensajeError');

const resumenPresupuesto = document.getElementById('resumenPresupuesto');
const resumenGastado = document.getElementById('resumenGastado');
const resumenRestante = document.getElementById('resumenRestante');
const alertaPresupuesto = document.getElementById('alertaPresupuesto');
const listaGastos = document.getElementById('listaGastos');

let totalGastado = 0;

function actualizarResumen() {
    const presupuesto = parseFloat(inputPresupuesto.value) || 0;
    const restante = presupuesto - totalGastado;

    resumenPresupuesto.textContent = presupuesto;
    resumenGastado.textContent = totalGastado;
    resumenRestante.textContent = restante;

    if (restante < 0) {
        resumenRestante.classList.add('excedido');
        alertaPresupuesto.classList.add('excedido');
        alertaPresupuesto.textContent = 'Has superado tu presupuesto';
    } else {
        resumenRestante.classList.remove('excedido');
        alertaPresupuesto.classList.remove('excedido');
        alertaPresupuesto.textContent = '';
    }
}

inputPresupuesto.addEventListener('input', actualizarResumen);

btnAgregarGasto.addEventListener('click', () => {
    const nombre = inputNombreGasto.value.trim();
    const valor = parseFloat(inputValorGasto.value);

    if (nombre === '' || isNaN(valor) || valor <= 0) {
        mensajeError.textContent = 'Ingresa un nombre y un valor válido para el gasto';
        return;
    }

    mensajeError.textContent = '';
    totalGastado += valor;

    const item = document.createElement('li');
    item.textContent = `${nombre}: $${valor}`;
    listaGastos.appendChild(item);

    inputNombreGasto.value = '';
    inputValorGasto.value = '';
    inputNombreGasto.focus();

    actualizarResumen();
});
