import { TareaProvider } from "./context/tareas/TareaProvider";
import DashboardDia from "./pages/gestionDia/DashboardDia";

function App() {
    return (
        <TareaProvider>
            <DashboardDia/>
        </TareaProvider>
    )
}

export default App;