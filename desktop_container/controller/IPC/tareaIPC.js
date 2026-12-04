import { ipcMain } from "electron";

export default function registrarTareaIPC(tareaService) {

    ipcMain.handle("tarea:crear", (_, datos) => {
        return tareaService.crear(datos);
    });

    ipcMain.handle("tarea:obtenerTodas", () => {
        return tareaService.obtenerTodas();
    });

    ipcMain.handle("tarea:actualizar", (_, datos) => {
        return tareaService.actualizar(datos);
    });

    ipcMain.handle("tarea:eliminar", (_, id) => {
        return tareaService.eliminar(id);
    });
}
