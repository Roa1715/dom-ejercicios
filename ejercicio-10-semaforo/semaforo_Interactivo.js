const configuracion = {
    rojo:{
        elemento: document.getElementById('luz_roja'),
        clasesActivas: ['bg-red-500', 'shadow-[0_0_20px_#ef4444]']
    },
    amarillo:{
        elemento: document.getElementById('luz_amarilla'),
        clasesActivas: ['bg-yellow-400', 'shadow-[0_0_20px_#facc15]']
    },
    verde:{
        elemento: document.getElementById('luz_verde'),
        clasesActivas: ['bg-green-500', 'shadow-[0_0_20px_#22c55e]']
    }
};

const claseapagada ='bg-neutral-700';

function encender(ColorElegido){
    Object.values(configuracion).forEach(luz =>{
        luz.elemento.classList.remove(...luz.clasesActivas);
        luz.elemento.classList.add(claseapagada);
    });

    const Luzseleccionada = configuracion[ColorElegido];
    Luzseleccionada.elemento.classList.remove(claseapagada);
    Luzseleccionada.elemento.classList.add(...Luzseleccionada.clasesActivas);
}