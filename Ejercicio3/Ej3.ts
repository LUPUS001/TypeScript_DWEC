function sumar(): void {
    // Leemos los inputs del HTML
    // (el 'as HTMLInputElement' es obligatorio en TypeScript para leer valores)
    let n1 = (document.getElementById("num1") as HTMLInputElement).value;
    let n2 = (document.getElementById("num2") as HTMLInputElement).value;

    let suma = parseFloat(n1) + parseFloat(n2);

    // Creamos el campo de texto dinámicamente
    let inputResultado = document.createElement("input");
    inputResultado.type = "text";
    inputResultado.value = suma.toString();

    // Lo añadimos a la pantalla
    let contenedor = document.getElementById("resultado-container");
    if(contenedor) {
        contenedor.appendChild(inputResultado);
    }
}