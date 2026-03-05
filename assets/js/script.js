class AdministradorUsuarios {
  constructor() {
    this.usuarios = [];

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/users");
    xhr.onload = () => {
      if (xhr.status === 200) {
        this.usuarios = JSON.parse(xhr.responseText);
        console.log("Datos cargados correctamente");
      }
    };
    xhr.send();
  }

  mostrarResultado(texto) {
    document.getElementById("resultado").textContent = texto;
  }

  listarNombres() {
    let nombres = this.usuarios.map(u => u.name).join("\n");
    this.mostrarResultado(nombres);
  }

  buscarUsuarioBasico() {
    let nombre = prompt("Ingrese el nombre del usuario:");
    let usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());

    if (usuario) {
      this.mostrarResultado(
        `Username: ${usuario.username}\nEmail: ${usuario.email}`
      );
    } else {
      this.mostrarResultado("Usuario no encontrado.");
    }
  }

  buscarDireccion() {
    let nombre = prompt("Ingrese el nombre del usuario:");
    let usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());

    if (usuario) {
      let dir = usuario.address;
      this.mostrarResultado(
        `Street: ${dir.street}
Suite: ${dir.suite}
City: ${dir.city}
Zipcode: ${dir.zipcode}
Lat: ${dir.geo.lat}
Lng: ${dir.geo.lng}`
      );
    } else {
      this.mostrarResultado("Usuario no encontrado.");
    }
  }

  buscarInfoAvanzada() {
    let nombre = prompt("Ingrese el nombre del usuario:");
    let usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());

    if (usuario) {
      this.mostrarResultado(
        `Teléfono: ${usuario.phone}
Web: ${usuario.website}
Compañía: ${usuario.company.name}
Catchphrase: ${usuario.company.catchPhrase}
BS: ${usuario.company.bs}`
      );
    } else {
      this.mostrarResultado("Usuario no encontrado.");
    }
  }

  listarCompanias() {
    let texto = this.usuarios
      .map(u => `${u.company.name} → "${u.company.catchPhrase}"`)
      .join("\n");

    this.mostrarResultado(texto);
  }

  listarOrdenados() {
    let ordenados = [...this.usuarios]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(u => u.name)
      .join("\n");

    this.mostrarResultado(ordenados);
  }
}

const admin = new AdministradorUsuarios();
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}