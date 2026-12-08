import { useReducer, useEffect, useCallback } from "react";
import { tareaAdapter } from "../adapters/adapters";
import { TareaContext } from "./TareaContext";
import { tareaReducer, estadoInicialTarea, ACCIONES_TAREA } from "./tareaReducer";

export function TareaProvider({ children }) {
  const [state, dispatch] = useReducer(tareaReducer, estadoInicialTarea);

  const cargarTareas = useCallback(async () => {
    dispatch({ type: ACCIONES_TAREA.INICIAR_CARGA });
    const res = await tareaAdapter.obtenerTodas();

    if (res.status) {
      dispatch({ type: ACCIONES_TAREA.ESTABLECER_TAREAS, payload: res.data });
    } else {
      dispatch({ type: ACCIONES_TAREA.ERROR, payload: res.message });
    }
  }, []);

  const crearTarea = async (datos) => {
    dispatch({ type: ACCIONES_TAREA.INICIAR_CARGA });
    const res = await tareaAdapter.crear(datos);

    if (res.status) {
      dispatch({ type: ACCIONES_TAREA.AGREGAR_TAREA, payload: res.data });
      return true;
    }
    dispatch({ type: ACCIONES_TAREA.ERROR, payload: res.message });
    return false;
  };

  const actualizarTarea = async (datos) => {
    const res = await tareaAdapter.actualizar(datos);

    if (res.status) {
      dispatch({ type: ACCIONES_TAREA.ACTUALIZAR_TAREA, payload: res.data });
      return true;
    }
    dispatch({ type: ACCIONES_TAREA.ERROR, payload: res.message });
    return false;
  };

  const eliminarTarea = async (id) => {
    const res = await tareaAdapter.eliminar(id);

    if (res.status) {
      dispatch({ type: ACCIONES_TAREA.ELIMINAR_TAREA, payload: id });
      return true;
    }
    dispatch({ type: ACCIONES_TAREA.ERROR, payload: res.message });
    return false;
  };

  useEffect(() => {
    cargarTareas();
  }, [cargarTareas]);

  return (
    <TareaContext.Provider
      value={{
        tareas: state.tareas,
        cargando: state.cargando,
        error: state.error,
        cargarTareas,
        crearTarea,
        actualizarTarea,
        eliminarTarea,
      }}
    >
      {children}
    </TareaContext.Provider>
  );
}