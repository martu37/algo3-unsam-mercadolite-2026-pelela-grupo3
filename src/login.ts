export class Login {
    nuevoUsuarioNombre = ''
    usuario: Usuario = new Usuario()
    ingresarUsuario() {
        this.usuario.nombre = this.nuevoUsuarioNombre
        localStorage.setItem('nombreUsuario', this.usuario.nombre)
        navegarA('/catalog')
    }

}

function navegarA(path: string) {
    window.location.href = path
}

class Usuario {
    nombre = ''
}
