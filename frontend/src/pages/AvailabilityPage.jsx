import { useState } from "react";

import { useEmployees } from "../hooks/useEmployees";
import { useWeek } from "../hooks/useWeek";
import { useAvailability } from "../hooks/useAvailability";

import PageHeader from "../components/PageHeader";
import EmployeeSelect from "../components/EmployeeSelect";
import WeekNavigation from "../components/WeekNavigation";
import AvailabilityForm from "../components/AvailabilityForm";
import AvailabilityList from "../components/AvailabilityList";
import StatusMessage from "../components/StatusMessage";

import { toDateString } from "../utils/dateUtils";

function AvailabilityPage() {
    const [selectedEmployeeId, setSelectedEmployeeId] = useState("");

    const {
        employees,
        loading: employeesLoading,
        error: employeesError
    } = useEmployees();

    const {
        weekStart,
        previousWeek,
        nextWeek,
        resetWeek
    } = useWeek();

    const {
        availabilities,
        loading,
        saving,
        error,
        message,
        save,
        clearMessage
    } = useAvailability(selectedEmployeeId);

    // Coordinate employee selection and clear previous feedback.
    const handleEmployeeChange = employeeId => {
        setSelectedEmployeeId(employeeId);
        clearMessage();
    };

    return (
        <section>
            <PageHeader
                title="My availability"
                description="Manage the dates and times you are available to work."
            />

            <div className="panel employee-panel">
                <EmployeeSelect
                    employees={employees}
                    selectedId={selectedEmployeeId}
                    onChange={handleEmployeeChange}
                    disabled={employeesLoading || saving}
                />

                {employeesLoading && (
                    <p role="status">Loading employees...</p>
                )}

                {employeesError && (
                    <StatusMessage
                        message={{
                            type: "error",
                            text: employeesError
                        }}
                    />
                )}
            </div>

            <div className="columns">
                <section className="panel">
                    <h2>Weekly availability</h2>

                    <WeekNavigation
                        weekStart={weekStart}
                        onPrevious={() => {
                            previousWeek();
                            clearMessage();
                        }}
                        onNext={() => {
                            nextWeek();
                            clearMessage();
                        }}
                        onReset={() => {
                            resetWeek();
                            clearMessage();
                        }}
                        disabled={saving}
                    />

                    {error ? (
                        <StatusMessage
                            message={{
                                type: "error",
                                text: error
                            }}
                        />
                    ) : (
                        <AvailabilityList
                            availabilities={availabilities}
                            loading={loading}
                            employeeSelected={Boolean(selectedEmployeeId)}
                            weekStart={weekStart}
                        />
                    )}
                </section>

                <section className="panel">
                    <h2>Add availability</h2>

                    {/* Reset form inputs when the employee or week changes. */}
                    <AvailabilityForm
                        key={`${selectedEmployeeId}-${toDateString(weekStart)}`}
                        weekStart={weekStart}
                        onSave={save}
                        saving={saving}
                        disabled={
                            !selectedEmployeeId ||
                            loading ||
                            Boolean(error)
                        }
                    />

                    <StatusMessage message={message} />
                </section>
            </div>
        </section>
    );
}

export default AvailabilityPage;