# Ejercicios de DOM con JavaScript

Colección de 15 ejercicios prácticos para trabajar con el DOM, eventos, formularios y manipulación de elementos HTML/CSS usando JavaScript.

## Cómo probarlos

Abre el archivo `.html` de cualquier carpeta directamente en tu navegador (o usando una extensión como Live Server).

---

## Lista de ejercicios

1. **[Ejercicio 01 - Saludo](./ejercicio-01-saludo/saludo.html)**
   Pide tu nombre en un campo de texto y, al hacer clic en el botón, muestra un mensaje de bienvenida y limpia el input (`click`, `textContent`).

2. **[Ejercicio 02 - Contador](./ejercicio-02-contador/contador.html)**
   Muestra un número en pantalla con un botón para incrementarlo de 1 en 1 y otro para reiniciarlo a `0`.

3. **[Ejercicio 03 - Vista previa](./ejercicio-03-vista-previa/vista_previa.html)**
   Muestra en tiempo real dentro de un párrafo exactamente lo que vas escribiendo en el campo de texto (evento `input`).

4. **[Ejercicio 04 - Cambiador de color](./ejercicio-04-cambiador-color/cambiador_de_color.html)**
   Cambia el color de fondo de una tarjeta al elegir una opción en un menú desplegable (`change` y lectura de atributos personalizados).

5. **[Ejercicio 05 - Mensaje con Enter](./ejercicio-05-mensaje-enter/mensaje.html)**
   Formulario que agrega el texto escrito como un nuevo elemento `<li>` en una lista al enviarlo con Enter o el botón, sin recargar la página (`submit`, `preventDefault`, `createElement`).

6. **[Ejercicio 06 - Calculadora de IMC](./ejercicio-06-calculadora-imc/CalculadorImc.html)**
   Calcula el Índice de Masa Corporal a partir del peso y la estatura. Valida los datos, convierte centímetros a metros automáticamente si es necesario y muestra el resultado con 2 decimales.

7. **[Ejercicio 07 - Verificador de contraseña](./ejercicio-07-verificador-contrasena/verificador_de_contraseña.html)**
   Evalúa en tiempo real la longitud de la contraseña escrita y muestra si es `Corta` (menos de 6 caracteres), `larga` (de 6 a 9) o `Perfecta` (10 o más).

8. **[Ejercicio 08 - Lista de compras](./ejercicio-08-lista-compras/lista_de_compras.html)**
   Permite agregar productos a una lista desde un formulario. Si intentas enviar el campo vacío, muestra un aviso de error y marca el borde del input en rojo.

9. **[Ejercicio 09 - Tarjeta de perfil](./ejercicio-09-tarjeta-perfil/tarjeta_de_perfil.html)**
   Actualiza en vivo una tarjeta de perfil con nombre, profesión e imagen por URL. Si la URL está vacía o no carga, restaura la imagen original (evento `error`).

10. **[Ejercicio 10 - Semáforo](./ejercicio-10-semaforo/semaforo_Interactivo.html)**
    Semáforo interactivo que enciende una luz a la vez (rojo, amarillo o verde) y apaga las demás intercambiando clases CSS (`classList`).

11. **[Ejercicio 11 - Formulario de registro](./ejercicio-11-formulario-registro/formulario_registro.html)**
    Valida nombre (obligatorio), correo (debe incluir `@`) y edad (mayor o igual a 18), mostrando estados visuales de error/validez y un mensaje de éxito cuando todo es correcto.

12. **[Ejercicio 12 - Tabla de multiplicar](./ejercicio-12-tabla-multiplicar/tabla_multiplicar.html)**
    Recibe un número y genera dinámicamente una tabla HTML con sus multiplicaciones del 1 al 10.

13. **[Ejercicio 13 - Galería de imágenes](./ejercicio-13-galeria-imagenes/index.html)**
    Muestra una imagen principal y varias miniaturas; al hacer clic en una miniatura actualiza la imagen grande, cambia el título (`dataset`) y resalta la miniatura activa.

14. **[Ejercicio 14 - Calculadora de presupuesto](./ejercicio-14-calculadora-presupuesto/index.html)**
    Permite ingresar un presupuesto inicial y registrar gastos con nombre y monto. Actualiza el total gastado, el restante y muestra una alerta en rojo si superas tu presupuesto.

15. **[Ejercicio 15 - Gestor de tareas](./ejercicio-15-gestor-tareas/index.html)**
    App de tareas con prioridad, contador de pendientes, botones para completar o eliminar, filtros (`Todas`, `Pendientes`, `Completadas`) y detalle de la tarea al pasar el cursor (`mouseenter` / `mouseleave`).
