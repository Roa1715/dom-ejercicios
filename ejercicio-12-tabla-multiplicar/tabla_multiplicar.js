const inputNum = document.getElementById("numero");
    const btn = document.getElementById("btnMultiplicar");
    const contenedor = document.getElementById("contenedorTabla");

    btn.addEventListener("click", () => {
      if (inputNum.value === "") return;
      const n = Number(inputNum.value);

      let filas = "";
      for (let i = 1; i <= 10; i++) {
        filas += `
          <tr>
            <td>${n} x ${i}</td>
            <td>${n * i}</td>
          </tr>
        `;
      }

      contenedor.innerHTML = `
        <table border="1">
          <thead>
            <tr>
              <th>Operación</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            ${filas}
          </tbody>
        </table>
      `;
    });