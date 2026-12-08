import Resultado from "./Resultados";

export const ejecutarIPC = async (llamada) => {
  try {
    return await llamada();
  } catch (error) {
    return Resultado.error("Ocurrió un error al conectarse con Electron: " + (error?.message || error));
  }
};