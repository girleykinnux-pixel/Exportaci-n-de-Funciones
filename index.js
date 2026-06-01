const { Usuario, UsuarioVIP } = require('./usuario.js');
const { Producto, ProductoDigital } = require('./producto.js');
const { calcularTotalCarrito } = require('./utilidades.js');

const clienteRegular = new Usuario("Juan Pérez", "juan@mail.com");
const administrador  = new Usuario("Marta Gómez", "marta@admin.com", "administrador");
const clienteVip     = new UsuarioVIP("Diego Silva", "diego@vip.com", "Gold");

const teclado = new Producto("Teclado Mecánico RGB", 180000, "Tecnología");
const cafe    = new Producto("Café de Origen 500g", 32000, "Alimentos");

const cursoJS = new ProductoDigital("Master en JavaScript", 120000, "De por vida");
const hosting = new ProductoDigital("Plan Hosting Web", 45000, "Mensual");

console.log("DESACTIVANDO USUARIO...");
console.log(clienteRegular.desactivar());
console.log(clienteRegular.resumen());

console.log("APLICANDO DESCUENTO DEL 20%");
const precioConDescuento = teclado.aplicarDescuento(20);
console.log(`Producto: ${teclado.nombre}`);
console.log(`Precio base original: $${teclado.precio}`);
console.log(`Precio con 20% de descuento (sin IVA): $${precioConDescuento}`);

console.log("TARJETAS DE PRODUCTOS EN TIENDA");
const inventario = [teclado, cafe, cursoJS, hosting];
inventario.forEach(producto => console.log(producto.tarjeta()));

console.log("RESUMEN DE USUARIOS");
const listaUsuarios = [clienteRegular, administrador, clienteVip];
listaUsuarios.forEach(usuario => console.log(usuario.resumen()));


console.log("CARRITO DE COMPRAS");

const carrito = [teclado, cafe, cursoJS];

const totalFacturado = calcularTotalCarrito(carrito);
console.log(`Productos en el carrito: ${carrito.map(p => p.nombre).join(', ')}`);
console.log(`Total neto a pagar (con IVA correspondiente): $${totalFacturado.toFixed(2)}`);
