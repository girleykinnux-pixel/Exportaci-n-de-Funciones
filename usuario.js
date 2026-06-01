// usuario.js

class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo() {
        return `Hola, soy ${this.nombre} y mi rol es ${this.rol}.`;
    }

    desactivar() {
        this.activo = false;
        return `La cuenta de ${this.nombre} ha sido desactivada con éxito.`;
    }

    resumen() {
        const estado = this.activo ? "activa" : "inactiva";
        return `Resumen -> Nombre: ${this.nombre} | Email: ${this.email} | Rol: ${this.rol} | Estado: Cuenta ${estado}`;
    }
}

class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {

        super(nombre, email, "cliente VIP");
        this.membresia = membresia;
    }

    saludo() {
        return `${super.saludo()} Mi nivel de membresía es ${this.membresia}.`;
    }

    beneficios() {
        return `Como miembro ${this.membresia}, tienes acceso a soporte 24/7 y descuentos exclusivos.`;
    }
}

module.exports = {
    Usuario,
    UsuarioVIP
};

const usuario1 = new Usuario("Carlos", "carlos@mail.com");
const usuario2 = new Usuario("Ana", "ana@mail.com", "administrador");

console.log(usuario1.saludo());
console.log(usuario1.resumen());
console.log(usuario2.saludo());
console.log(usuario2.resumen());

console.log("(VIP)");
const usuarioVip = new UsuarioVIP("Elena", "elena@mail.com", "Platinum");

console.log(usuarioVip.saludo()); 

console.log(usuarioVip.beneficios());

console.log(usuarioVip.resumen()); 
console.log(usuarioVip.desactivar()); 
console.log(usuarioVip.resumen());