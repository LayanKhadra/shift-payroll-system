import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import { getAvailability, saveAvailability } from "../api/availabilityApi";
import { messageFrom } from "../api/http";
import EmployeeSelect from "../components/EmployeeSelect";
import AvailabilityForm from "../components/AvailabilityForm";
import AvailabilityList from "../components/AvailabilityList";
import StatusMessage from "../components/StatusMessage";

function AvailabilityPage() {

    const [employees, setEmployees] = useState([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
    const [availabilities, setAvailabilities] = useState([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        getEmployees()
            .then(setEmployees)
            .catch((error) => setMessage({ type: "error", text: messageFrom(error) }));
    }, []);

    useEffect(() => {
        if (selectedEmployeeId === "") {
            setAvailabilities([]);
            return;
        }

        let ignore = false;
        setLoading(true);
        getAvailability(selectedEmployeeId)
            .then((data) => {
                if (!ignore) setAvailabilities(data);
            })
            .catch((error) => {
                if (!ignore) setMessage({ type: "error", text: messageFrom(error) });
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [selectedEmployeeId]);

    const handleEmployeeChange = (employeeId) => {
        setSelectedEmployeeId(employeeId);
        setMessage(null);
    };

    const handleSave = (availability) => {
        setSaving(true);
        setMessage(null);
        saveAvailability(selectedEmployeeId, availability)
            .then((saved) => {
                setAvailabilities((current) => [...current, saved]);
                setMessage({ type: "success", text: "Availability saved." });
            })
            .catch((error) => setMessage({ type: "error", text: messageFrom(error) }))
            .finally(() => setSaving(false));
    };

    return (
        <section>
            <h1>My availability</h1>
            <div className="columns">
                <div>
                    <EmployeeSelect
                        employees={employees}
                        selectedId={selectedEmployeeId}
                        onChange={handleEmployeeChange}
                    />
                    <AvailabilityForm
                        onSave={handleSave}
                        saving={saving}
                        disabled={selectedEmployeeId === ""}
                    />
                    <StatusMessage message={message} />
                </div>
                <AvailabilityList
                    availabilities={availabilities}
                    loading={loading}
                    employeeSelected={selectedEmployeeId !== ""}
                />
            </div>
        </section>
    );
}

export default AvailabilityPage;