import { ipcMain } from "electron";

export default function registrarActividadIPC(actividadService) {

    ipcMain.handle("actividad:crear", (_, datos) => {
        return actividadService.crear(datos);
    });

    ipcMain.handle("actividad:obtenerTodas", () => {
        return actividadService.obtenerTodas();
    });

    ipcMain.handle("actividad:actualizar", (_, datos) => {
        return actividadService.actualizar(datos);
    });

    ipcMain.handle("actividad:eliminar", (_, id) => {
        return actividadService.eliminar(id);
    });

    ipcMain.handle("actividad:nuevaVersion", (_, datos) => {
        return actividadService.nuevaVersion(datos);
    });

    ipcMain.handle("actividad:asignar", (_, idRutina, idActividad) => {
        return actividadService.asignar(idRutina, idActividad);
    });
}
