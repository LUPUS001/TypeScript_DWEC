// Función que pide el ejercicio
function calcularTicket(precioSinIva: number): void {
    let iva: number = precioSinIva * 0.21; // Asumimos 21% de IVA
    let total: number = precioSinIva + iva;

    // 'toFixed(2)' redondea a 2 decimales
    console.log("Precio: " + precioSinIva);
    console.log("IVA: " + iva.toFixed(2));
    console.log("Total a pagar: " + total.toFixed(2));
}

// Probamos la función con un precio de 55.50
calcularTicket(55.50);