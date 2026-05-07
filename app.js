/* ============================================
   EVA 2 — LÓGICA DEL PANEL DE USUARIOS
   Vanilla JavaScript (sin frameworks)
   ============================================ */

// === DATOS INICIALES ===
let usuarios = [
  { id: 1, nombre: "Juan Pérez", edad: 30, rol: "Administrador", activo: true },
  { id: 2, nombre: "María López", edad: 25, rol: "Usuario", activo: true },
  { id: 3, nombre: "Carlos Díaz", edad: 35, rol: "Usuario", activo: false },
];

let siguienteId = 4;

// === ELEMENTOS DEL DOM ===
const formulario = document.getElementById("form-usuario");
const inputNombre = document.getElementById("inp-nombre");
const inputEdad = document.getElementById("inp-edad");
const selectRol = document.getElementById("inp-rol");
const contenedorErrores = document.getElementById("errores");
const cuerpoTabla = document.getElementById("tabla-body");
const estadoVacio = document.getElementById("empty-state");
const filtroRol = document.getElementById("filtro-rol");
const ordenEdad = document.getElementById("orden-edad");
const statTotal = document.getElementById("stat-total");
const statActivos = document.getElementById("stat-activos");
const statInactivos = document.getElementById("stat-inactivos");

// === VALIDACIÓN DEL FORMULARIO ===
function validarFormulario() {
  const errores = [];
  const nombreValor = inputNombre.value.trim();
  const edadValor = inputEdad.value.trim();
  const edadNumero = Number(edadValor);

  if (!nombreValor) {
    errores.push("⚠ El nombre no puede estar vacío.");
  }
  if (!edadValor || isNaN(edadNumero) || edadNumero <= 0) {
    errores.push("⚠ La edad debe ser un número mayor a 0.");
  }

  if (errores.length > 0) {
    mostrarErrores(errores);
    return false;
  }

  ocultarErrores();
  return true;
}

// === MOSTRAR / OCULTAR ERRORES ===
function mostrarErrores(listaErrores) {
  contenedorErrores.innerHTML = listaErrores.map(function (error) {
    return "<div>" + error + "</div>";
  }).join("");
  contenedorErrores.style.display = "block";
}

function ocultarErrores() {
  contenedorErrores.innerHTML = "";
  contenedorErrores.style.display = "none";
}

// === AGREGAR USUARIO ===
function agregarUsuario() {
  if (!validarFormulario()) return;

  var nuevoUsuario = {
    id: siguienteId,
    nombre: inputNombre.value.trim(),
    edad: Number(inputEdad.value),
    rol: selectRol.value,
    activo: true,
  };

  usuarios.push(nuevoUsuario);
  siguienteId++;

  // Limpiar formulario
  inputNombre.value = "";
  inputEdad.value = "";
  selectRol.value = "Usuario";
  ocultarErrores();

  renderizarTodo();
}

// === CAMBIAR ESTADO (ACTIVO/INACTIVO) ===
function cambiarEstado(id) {
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === id) {
      usuarios[i].activo = !usuarios[i].activo;
      break;
    }
  }
  renderizarTodo();
}

// === ELIMINAR USUARIO ===
function eliminarUsuario(id) {
  usuarios = usuarios.filter(function (usuario) {
    return usuario.id !== id;
  });
  renderizarTodo();
}

// === FILTRAR Y ORDENAR ===
function obtenerUsuariosFiltrados() {
  var filtroActual = filtroRol.value;
  var ordenActual = ordenEdad.value;

  var resultado = usuarios.slice(); // copia del arreglo

  // Filtrar por rol
  if (filtroActual !== "Todos") {
    resultado = resultado.filter(function (usuario) {
      return usuario.rol === filtroActual;
    });
  }

  // Ordenar por edad
  if (ordenActual === "asc") {
    resultado.sort(function (a, b) { return a.edad - b.edad; });
  } else if (ordenActual === "desc") {
    resultado.sort(function (a, b) { return b.edad - a.edad; });
  }

  return resultado;
}

// === RENDERIZAR TABLA ===
function renderizarTabla() {
  var usuariosFiltrados = obtenerUsuariosFiltrados();

  if (usuariosFiltrados.length === 0) {
    cuerpoTabla.innerHTML = "";
    estadoVacio.style.display = "block";
    return;
  }

  estadoVacio.style.display = "none";

  var html = "";
  for (var i = 0; i < usuariosFiltrados.length; i++) {
    var usuario = usuariosFiltrados[i];
    var claseBadgeRol = usuario.rol === "Administrador" ? "badge-admin" : "badge-user";
    var iconoRol = usuario.rol === "Administrador" ? "🛡️" : "👤";
    var claseBadgeEstado = usuario.activo ? "badge-activo" : "badge-inactivo";
    var textoEstado = usuario.activo ? "● Activo" : "○ Inactivo";
    var claseBotonToggle = usuario.activo ? "btn-toggle-off" : "btn-toggle-on";
    var textoBotonToggle = usuario.activo ? "Desactivar" : "Activar";

    html += '<tr style="animation-delay:' + (i * 0.05) + 's">';
    html += '  <td><span class="user-name">' + usuario.nombre + '</span></td>';
    html += '  <td><span class="user-age">' + usuario.edad + ' años</span></td>';
    html += '  <td><span class="badge-rol ' + claseBadgeRol + '">' + iconoRol + ' ' + usuario.rol + '</span></td>';
    html += '  <td><span class="badge-estado ' + claseBadgeEstado + '">' + textoEstado + '</span></td>';
    html += '  <td>';
    html += '    <div class="d-flex gap-1">';
    html += '      <button class="btn-action ' + claseBotonToggle + '" onclick="cambiarEstado(' + usuario.id + ')">' + textoBotonToggle + '</button>';
    html += '      <button class="btn-action btn-delete" onclick="eliminarUsuario(' + usuario.id + ')">Eliminar</button>';
    html += '    </div>';
    html += '  </td>';
    html += '</tr>';
  }

  cuerpoTabla.innerHTML = html;
}

// === RENDERIZAR ESTADÍSTICAS ===
function renderizarEstadisticas() {
  var totalUsuarios = usuarios.length;
  var totalActivos = usuarios.filter(function (u) { return u.activo; }).length;
  var totalInactivos = usuarios.filter(function (u) { return !u.activo; }).length;

  statTotal.textContent = totalUsuarios;
  statActivos.textContent = totalActivos;
  statInactivos.textContent = totalInactivos;

  // Actualizar barras de progreso
  var porcentajeActivos = totalUsuarios > 0 ? (totalActivos / totalUsuarios) * 100 : 0;
  var porcentajeInactivos = totalUsuarios > 0 ? (totalInactivos / totalUsuarios) * 100 : 0;

  var barraActiva = document.querySelector(".active-fill");
  var barraInactiva = document.querySelector(".inactive-fill");
  if (barraActiva) barraActiva.style.width = porcentajeActivos + "%";
  if (barraInactiva) barraInactiva.style.width = porcentajeInactivos + "%";
}

// === RENDERIZAR TODO ===
function renderizarTodo() {
  renderizarTabla();
  renderizarEstadisticas();
}

// === EVENT LISTENERS ===
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  agregarUsuario();
});

filtroRol.addEventListener("change", renderizarTabla);
ordenEdad.addEventListener("change", renderizarTabla);

// === INICIALIZAR ===
renderizarTodo();
