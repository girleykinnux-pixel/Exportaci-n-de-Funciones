// utilidades.js
function calcularTotalCarrito(productos) {
    return productos.reduce((acumulador, producto) => {
        return acumulador + producto.calcularTotal();
    }, 0);
}

module.exports = {
    calcularTotalCarrito
};