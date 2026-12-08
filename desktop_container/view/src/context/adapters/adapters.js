import { ejecutarIPC } from "./ejecutarIPC";

export const actividadAdapter = {
  crear: (datos) => ejecutarIPC(() => window.api.actividad.crear(datos)),
  obtenerTodas: () => ejecutarIPC(() => window.api.actividad.obtenerTodas()),
  actualizar: (datos) => ejecutarIPC(() => window.api.actividad.actualizar(datos)),
  eliminar: (id) => ejecutarIPC(() => window.api.actividad.eliminar(id)),
  nuevaVersion: (datos) => ejecutarIPC(() => window.api.actividad.nuevaVersion(datos)),
  asignar: (idRutina, idActividad) => ejecutarIPC(() => window.api.actividad.asignar(idRutina, idActividad)),
};

export const rutinaAdapter = {
  crear: (datos) => ejecutarIPC(() => window.api.rutina.crear(datos)),
  obtener: (id) => ejecutarIPC(() => window.api.rutina.obtener(id)),
  obtenerTodas: () => ejecutarIPC(() => window.api.rutina.obtenerTodas()),
  actualizar: (datos) => ejecutarIPC(() => window.api.rutina.actualizar(datos)),
  eliminar: (id) => ejecutarIPC(() => window.api.rutina.eliminar(id)),
};

export const seguimientoAdapter = {
  crear: (datos) => ejecutarIPC(() => window.api.seguimiento.crear(datos)),
  obtenerTodas: () => ejecutarIPC(() => window.api.seguimiento.obtenerTodas()),
  actualizar: (datos) => ejecutarIPC(() => window.api.seguimiento.actualizar(datos)),
  eliminar: (id) => ejecutarIPC(() => window.api.seguimiento.eliminar(id)),
};

export const tareaAdapter = {
  crear: (datos) => ejecutarIPC(() => window.api.tarea.crear(datos)),
  obtenerTodas: () => ejecutarIPC(() => window.api.tarea.obtenerTodas()),
  actualizar: (datos) => ejecutarIPC(() => window.api.tarea.actualizar(datos)),
  eliminar: (id) => ejecutarIPC(() => window.api.tarea.eliminar(id)),
};