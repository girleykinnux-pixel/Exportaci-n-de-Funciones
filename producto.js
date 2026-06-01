class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio * 1.19;
    }

    aplicarDescuento(porcentaje) {
        const descuento = this.precio * (porcentaje / 100);
        return this.precio - descuento;
    }

    resumen() {
        return `Producto: ${this.nombre} | Categoría: ${this.categoria} | Precio Base: $${this.precio}`;
    }

    tarjeta() {
        return `[${this.categoria.toUpperCase()}] ${this.nombre} - Precio: $${this.calcularTotal().toFixed(2)} (IVA incl.)`;
    }
}

class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio, "Digital");
        this.licencia = licencia;
    }

    calcularTotal() {
        return this.precio;
    }

    tarjeta() {
        return `[DIGITAL - Licencia: ${this.licencia}] ${this.nombre} - Precio: $${this.calcularTotal().toFixed(2)}`;
    }
}

module.exports = {
    Producto,
    ProductoDigital
};

const prod1 = new Producto("Teclado Mecánico", 150000, "Tecnología");
const prod2 = new Producto("Café Premium", 25000, "Alimentos");

console.log(prod1.tarjeta());
console.log(prod2.tarjeta());

console.log(`Precio con 10% de descuento en Teclado: $${prod1.aplicarDescuento(10)}`);
console.log(`Confirmación precio original intacto: $${prod1.precio}`);

const prodDigital = new ProductoDigital("Curso JS Backend", 80000, "Anual");

console.log(`Precio base: $${prodDigital.precio}`);
console.log(`Total (calcularTotal): $${prodDigital.calcularTotal()}`);

console.log("Comparativa de Tarjetas en Tienda:");
console.log(prod1.tarjeta());
console.log(prodDigital.tarjeta());