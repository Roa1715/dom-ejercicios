const inputContraseña = document.getElementById('contra');
const texhelpcontra = document.getElementById('seguridad');

inputContraseña.addEventListener('input',()=>{
    const contador = inputContraseña.value.length;
     if (contador === 0) {
      texhelpcontra.textContent = "";
    } else if (contador < 6) {
      texhelpcontra.textContent = "Corta";
    }else if (contador >= 6 && contador <= 9) {
      texhelpcontra.textContent = "larga";
    }else {
      texhelpcontra.textContent = "Perfecta";
    } 

    
})