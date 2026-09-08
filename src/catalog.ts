export class Catalog {
  navBarVariant = 'primary';
  usuario = {
    nombre: localStorage.getItem('nombreUsuario') ?? ''
  }
}
