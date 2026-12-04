const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {

    rutina: {

        crear: (datos) =>
            ipcRenderer.invoke("rutina:crear", datos),

        obtener: (id) =>
            ipcRenderer.invoke("rutina:obtener", id),

        obtenerTodas: () =>
            ipcRenderer.invoke("rutina:obtenerTodas"),

        actualizar: (datos) =>
            ipcRenderer.invoke("rutina:actualizar", datos),

        eliminar: (id) =>
            ipcRenderer.invoke("rutina:eliminar", id)

    },

    actividad: {

        crear: (datos) =>
            ipcRenderer.invoke("actividad:crear", datos),

        obtenerTodas: () =>
            ipcRenderer.invoke("actividad:obtenerTodas"),

        actualizar: (datos) =>
            ipcRenderer.invoke("actividad:actualizar", datos),

        eliminar: (id) =>
            ipcRenderer.invoke("actividad:eliminar", id),

        nuevaVersion: (datos) =>
            ipcRenderer.invoke("actividad:nuevaVersion", datos),

        asignar: (idRutina, idActividad) =>
            ipcRenderer.invoke("actividad:asignar", idRutina, idActividad)

    },

    tarea: {

        crear: (datos) =>
            ipcRenderer.invoke("tarea:crear", datos),

        obtenerTodas: () =>
            ipcRenderer.invoke("tarea:obtenerTodas"),

        actualizar: (datos) =>
            ipcRenderer.invoke("tarea:actualizar", datos),

        eliminar: (id) =>
            ipcRenderer.invoke("tarea:eliminar", id)

    },

    seguimiento: {

        crear: (datos) =>
            ipcRenderer.invoke("seguimiento:crear", datos),

        obtenerTodas: () =>
            ipcRenderer.invoke("seguimiento:obtenerTodas"),

        actualizar: (datos) =>
            ipcRenderer.invoke("seguimiento:actualizar", datos),

        eliminar: (id) =>
            ipcRenderer.invoke("seguimiento:eliminar", id)

    }

});