export const estadoInicialTarea = {
  tareas: [],
  cargando: false,
  error: null,
};

export const ACCIONES_TAREA = {
  INICIAR_CARGA: "INICIAR_CARGA",
  ESTABLECER_TAREAS: "ESTABLECER_TAREAS",
  AGREGAR_TAREA: "AGREGAR_TAREA",
  ACTUALIZAR_TAREA: "ACTUALIZAR_TAREA",
  ELIMINAR_TAREA: "ELIMINAR_TAREA",
  ERROR: "ERROR",
};

export function tareaReducer(state, action) {
  switch (action.type) {
    case ACCIONES_TAREA.INICIAR_CARGA:
      return { ...state, cargando: true, error: null };

    case ACCIONES_TAREA.ESTABLECER_TAREAS:
      return { ...state, cargando: false, tareas: action.payload };

    case ACCIONES_TAREA.AGREGAR_TAREA:
      return {
        ...state,
        cargando: false,
        tareas: [...state.tareas, action.payload],
      };

    case ACCIONES_TAREA.ACTUALIZAR_TAREA:
      return {
        ...state,
        cargando: false,
        tareas: state.tareas.map((tarea) =>
          tarea.id === action.payload.id ? action.payload : tarea
        ),
      };

    case ACCIONES_TAREA.ELIMINAR_TAREA:
      return {
        ...state,
        cargando: false,
        tareas: state.tareas.filter((tarea) => tarea.id !== action.payload),
      };

    case ACCIONES_TAREA.ERROR:
      return { ...state, cargando: false, error: action.payload };

    default:
      return state;
  }
}