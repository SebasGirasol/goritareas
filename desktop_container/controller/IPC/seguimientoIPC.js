import { ipcMain } from "electron";

export default function registrarSeguimientoIPC(seguimientoService) {

    ipcMain.handle("seguimiento:crear", (_, datos) => {
        return seguimientoService.crear(datos);
    });

    ipcMain.handle("seguimiento:obtenerTodas", () => {
        return seguimientoService.obtenerTodas();
    });

    ipcMain.handle("seguimiento:actualizar", (_, datos) => {
        return seguimientoService.actualizar(datos);
    });

    ipcMain.handle("seguimiento:eliminar", (_, id) => {
        return seguimientoService.eliminar(id);
    });
}
