import { Navigate, Route, Routes } from "react-router-dom";

import NavBar from "./components/NavBar";
import AvailabilityPage from "./pages/AvailabilityPage";
import AssignShiftPage from "./pages/AssignShiftPage";
import MyShiftsPage from "./pages/MyShiftsPage";

function App() {
    return (
        <div className="app-layout">
            <NavBar />

            <main className="main-content">
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/availability" replace />}
                    />

                    <Route
                        path="/availability"
                        element={<AvailabilityPage />}
                    />

                    <Route
                        path="/assign-shift"
                        element={<AssignShiftPage />}
                    />

                    <Route
                        path="/shifts"
                        element={<MyShiftsPage />}
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;