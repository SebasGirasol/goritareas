import { useState } from "react";
import { useTareas } from "../../context/tareas/TareaContext";

function DashboardDia() {
  const {
    tareas,
    cargando,
    error,
    cargarTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea,
  } = useTareas();

  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [icono, setIcono] = useState("");
  const [tareaEditando, setTareaEditando] = useState(null);
  const [feedback, setFeedback] = useState("");

  // 1. CREAR o 2. ACTUALIZAR
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    if (tareaEditando) {
      const res = await actualizarTarea({
        ...tareaEditando,
        nombre,
        fecha: fecha || tareaEditando.fecha,
        icono,
      });
      setFeedback(res.message);
      if (res.ok) {
        setTareaEditando(null);
        setNombre("");
        setFecha("");
        setIcono("");
      }
    } else {
      const res = await crearTarea({
        nombre: nombre,
        completa: false,
        fecha: fecha || new Date().toISOString().split("T")[0],
        icono: icono,
      });
      setFeedback(res.message);
      if (res.ok) {
        setNombre("");
        setFecha("");
        setIcono("");
      }
    }
  };

  // Alternar estado 'completa' directamente desde el checkbox
  const handleToggleCompleta = async (tarea) => {
    const res = await actualizarTarea({
      ...tarea,
      completa: !tarea.completa,
    });
    setFeedback(res.message);
  };

  // Cargar datos en el formulario para editar
  const iniciarEdicion = (tarea) => {
    setTareaEditando(tarea);
    setNombre(tarea.nombre);
    setFecha(tarea.fecha || "");
    setIcono(tarea.icono || "");
  };

  // 3. ELIMINAR
  const handleEliminar = async (id) => {
    const res = await eliminarTarea(id);
    setFeedback(res.message);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "650px" }}>
      <h2>Banco de pruebas: Tareas</h2>

      {feedback && <p style={{ color: "green" }}>Backend dice: {feedback}</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* Formulario CREAR / ACTUALIZAR */}
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: "16px", display: "flex", flexWrap: "wrap", gap: "8px" }}
      >
        <input
          type="text"
          placeholder="Nombre de la tarea..."
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />
        <input
          type="text"
          placeholder="URL del icono..."
          value={icono}
          onChange={(e) => setIcono(e.target.value)}
        />
        <button type="submit" disabled={cargando}>
          {tareaEditando ? "Guardar" : "Crear"}
        </button>
        {tareaEditando && (
          <button
            type="button"
            onClick={() => {
              setTareaEditando(null);
              setNombre("");
              setFecha("");
              setIcono("");
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      {/* 4. RECARGAR */}
      <button onClick={cargarTareas} disabled={cargando} style={{ marginBottom: "16px" }}>
        {cargando ? "Cargando..." : "Recargar desde Electron"}
      </button>

      {/* LISTA DE TAREAS */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}
          >
            <input
              type="checkbox"
              checked={Boolean(tarea.completa)}
              onChange={() => handleToggleCompleta(tarea)}
            />
            {tarea.icono && (
              <img
                src={tarea.icono}
                alt="icono"
                style={{ width: "20px", height: "20px", objectFit: "contain" }}
              />
            )}
            <span style={{ textDecoration: tarea.completa ? "line-through" : "none" }}>
              <strong>#{tarea.id}</strong> - {tarea.nombre} ({tarea.fecha || "sin fecha"})
            </span>
            <button type="button" onClick={() => iniciarEdicion(tarea)}>
              Editar
            </button>
            <button type="button" onClick={() => handleEliminar(tarea.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DashboardDia;