import { app, BrowserWindow, ipcMain } from "electron";
import db from "./model/database/connection.js"
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { crearDependencias } from "./model/crearDependencias.js";
import registrarRutinaIPC from "./controller/IPC/rutinaIPC.js";
import registrarActividadIPC from "./controller/IPC/actividadIPC.js";
import registrarTareaIPC from "./controller/IPC/tareaIPC.js";
import registrarSeguimientoIPC from "./controller/IPC/seguimientoIPC.js";
import { inicializarBD } from "./model/database/schemas.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.whenReady().then(() => {

  inicializarBD(db);
  
  const {
    rutinaService,
    actividadService,
    tareaService,
    seguimientoService
  } = crearDependencias(db);

  registrarRutinaIPC(rutinaService);
  registrarActividadIPC(actividadService);
  registrarTareaIPC(tareaService);
  registrarSeguimientoIPC(seguimientoService);

  const win = new BrowserWindow({
    frame: false,
    width: 1200,
    height: 800,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'controller', 'preload', 'preload.js')
    }
  });

  win.webContents.openDevTools();

  win.loadURL('http://localhost:5173');
});