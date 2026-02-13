const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "gastos.db");
const db = new sqlite3.Database(dbPath);

let gastosCache = [];
let gastoEditando = null;

// Funciones del modal

// Abrir modal
function abrirModal() {
  gastoEditando = null;
  document.getElementById("modalGasto").style.display = "block";
  document.getElementById("fecha").valueAsDate = new Date();
  document.querySelector(".modal-header h2").textContent = "Nuevo Gasto";
  document.querySelector(".btn-primary").textContent = "Guardar Gasto";
}
// Cerrar modal con la cruz o clickeando afuera
function cerrarModal() {
  document.getElementById("modalGasto").style.display = "none";
  document.getElementById("formGasto").reset();

  gastoEditando = null;
  document.querySelector(".modal-header h2").textContent = "Nuevo Gasto";
  document.querySelector(".btn-primary").textContent = "Guardar Gasto";
}

window.onclick = function (event) {
  const modal = document.getElementById("modalGasto");
  if (event.target === modal) {
    cerrarModal();
  }
};

// Editar gasto
function editarGasto(id) {
  const gasto = gastosCache.find((g) => g.id === id);

  if (!gasto) {
    alert("Gasto no encontrado");
    return;
  }

  gastoEditando = id;

  document.getElementById("monto").value = gasto.monto;
  document.getElementById("categoriaModal").value = gasto.categoria;
  document.getElementById("fecha").value = gasto.fecha;
  document.getElementById("descripcion").value = gasto.descripcion || "";

  document.querySelector(".modal-header h2").textContent = "Editar Gasto";
  document.querySelector(".btn-primary").textContent = "Actualizar Gasto";

  document.getElementById("modalGasto").style.display = "block";
}

// Eliminar gasto
function eliminarGasto(id) {
  if (!confirm("¿Estás seguro de eliminar este gasto?")) {
    return;
  }

  db.run("DELETE FROM Gastos WHERE id = ?", [id], function (err) {
    if (err) {
      console.error("Error al eliminar:", err);
      alert("Error al eliminar el gasto");
      return;
    }

    console.log("Gasto eliminado con ID:", id);
    cargarGastos(); // Recargar la lista
  });
}

// Guardar gasto (crear o actualizar)
function guardarGasto(event) {
  event.preventDefault();

  const monto = parseFloat(document.getElementById("monto").value);
  const categoria = document.getElementById("categoriaModal").value;
  const fecha = document.getElementById("fecha").value;
  const descripcion =
    document.getElementById("descripcion").value.trim() || null;

  // Validaciones adicionales
  if (!monto || monto <= 0) {
    alert("El monto debe ser mayor a 0");
    return;
  }

  if (!categoria) {
    alert("Debes seleccionar una categoría");
    return;
  }

  if (!fecha) {
    alert("Debes seleccionar una fecha");
    return;
  }

  if (gastoEditando) {
    // ACTUALIZAR
    db.run(
      "UPDATE Gastos SET monto = ?, categoria = ?, fecha = ?, descripcion = ? WHERE id = ?",
      [monto, categoria, fecha, descripcion, gastoEditando],
      function (err) {
        if (err) {
          console.error("Error al actualizar:", err);
          alert("Error al actualizar el gasto");
          return;
        }

        console.log("Gasto actualizado con ID:", gastoEditando);
        gastoEditando = null;
        cerrarModal();
        cargarGastos();
      },
    );
  } else {
    // CREAR
    db.run(
      "INSERT INTO Gastos (monto, categoria, fecha, descripcion) VALUES (?, ?, ?, ?)",
      [monto, categoria, fecha, descripcion],
      function (err) {
        if (err) {
          console.error("Error al guardar:", err);
          alert("Error al guardar el gasto");
          return;
        }

        console.log("Gasto guardado con ID:", this.lastID);
        cerrarModal();
        cargarGastos();
        Anios();
      },
    );
  }
}

function Anios() {
  db.all(
    "SELECT DISTINCT strftime('%Y', fecha) as anio FROM Gastos ORDER BY anio DESC",
    (err, rows) => {
      if (err) {
        console.error("Error al obtener años:", err);
        return;
      }

      const selectAnio = document.getElementById("anio");
      selectAnio.innerHTML = '<option value="">Todos</option>';

      rows.forEach((row) => {
        const option = document.createElement("option");
        option.value = row.anio;
        option.textContent = row.anio;
        selectAnio.appendChild(option);
      });

      const anioActual = new Date().getFullYear().toString();
      if (rows.some((r) => r.anio === anioActual)) {
        selectAnio.value = anioActual;
      }
    },
  );
}

// Cargar todos los gastos
function cargarGastos() {
  db.all("SELECT * FROM Gastos ORDER BY fecha DESC", (err, rows) => {
    if (err) {
      console.error("Error al leer la base:", err);
      return;
    }

    gastosCache = rows;
    mostrarGastos(rows);
  });
}

// Mostrar gastos
function mostrarGastos(gastos) {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  let total = 0;

  gastos.forEach((gasto) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${gasto.id}</td>
      <td>$${gasto.monto.toFixed(2)}</td>
      <td>${gasto.categoria}</td>
      <td>${gasto.fecha}</td>
      <td>${gasto.descripcion || ""}</td>
      <td>
        <button onclick="editarGasto(${gasto.id})" class="btn-editar">✏️</button>
        <button onclick="eliminarGasto(${gasto.id})" class="btn-eliminar">🗑️</button>
      </td>
    `;

    tbody.appendChild(tr);
    total += gasto.monto;
  });

  document.getElementById("totalGastos").textContent = `$${total.toFixed(2)}`;
}

// Filtrar gastos por mes, año y categoría
function filtrarGastos() {
  const mes = document.getElementById("mes").value;
  const anio = document.getElementById("anio").value;
  const categoria = document.getElementById("categoria").value;

  let gastosFiltrados = gastosCache;

  if (anio) {
    gastosFiltrados = gastosFiltrados.filter((g) => g.fecha.startsWith(anio));
  }

  if (mes) {
    gastosFiltrados = gastosFiltrados.filter((g) => {
      const fechaMes = g.fecha.substring(5, 7);
      return fechaMes === mes;
    });
  }

  if (categoria) {
    gastosFiltrados = gastosFiltrados.filter((g) => g.categoria === categoria);
  }

  mostrarGastos(gastosFiltrados);
}

// Limpiar filtros
function limpiarFiltros() {
  document.getElementById("mes").value = "";
  document.getElementById("anio").value = "";
  document.getElementById("categoria").value = "";
  mostrarGastos(gastosCache);
}

// Inicializar
Anios();
cargarGastos();
