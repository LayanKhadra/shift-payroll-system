import { useState } from "react";

import PageHeader from "../components/PageHeader";
import EmployeeSelect from "../components/EmployeeSelect";
import WeekNavigation from "../components/WeekNavigation";
import AvailabilityList from "../components/AvailabilityList";
import ShiftAssignmentForm from "../components/ShiftAssignmentForm";
import ShiftList from "../components/ShiftList";
import StatusMessage from "../components/StatusMessage";

import { useEmployees } from "../hooks/useEmployees";
import { useAvailability } from "../hooks/useAvailability";
import { useShifts } from "../hooks/useShifts";
import { useWeek } from "../hooks/useWeek";

import { toDateString } from "../utils/dateUtils";

export default function AssignShiftPage() {
    const [selectedEmployeeId, setSelectedEmployeeId] =
        useState("");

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
        loading: availabilityLoading,
        error: availabilityError
    } = useAvailability(selectedEmployeeId);

    const {
        shifts,
        loading: shiftsLoading,
        saving,
        error: shiftsError,
        message,
        save,
        clearMessage
    } = useShifts(selectedEmployeeId);

    function handleEmployeeChange(employeeId) {
        setSelectedEmployeeId(employeeId);
        clearMessage();
    }

    function handleWeekChange(action) {
        clearMessage();
        action();
    }

    const error =
        employeesError || availabilityError || shiftsError;

    return (
        <>
            <PageHeader
                title="Assign shifts"
                description="Assign shifts based on employee availability."
            />

            <section className="panel">
                <EmployeeSelect
                    employees={employees}
                    selectedId={selectedEmployeeId}
                    onChange={handleEmployeeChange}
                    disabled={employeesLoading || saving}
                />
            </section>

            <StatusMessage
                message={
                    error
                        ? { type: "error", text: error }
                        : message
                }
            />

            <WeekNavigation
                weekStart={weekStart}
                onPrevious={() =>
                    handleWeekChange(previousWeek)
                }
                onNext={() =>
                    handleWeekChange(nextWeek)
                }
                onReset={() =>
                    handleWeekChange(resetWeek)
                }
                disabled={saving}
            />

            <div className="columns">
                <div>
                    <section className="panel">
                        <h2>Employee availability</h2>

                        <AvailabilityList
                            availabilities={availabilities}
                            loading={availabilityLoading}
                            employeeSelected={
                                Boolean(selectedEmployeeId)
                            }
                            weekStart={weekStart}
                        />
                    </section>

                    <section className="panel">
                        <h2>Assigned shifts</h2>

                        <ShiftList
                            shifts={shifts}
                            loading={shiftsLoading}
                            employeeSelected={
                                Boolean(selectedEmployeeId)
                            }
                            weekStart={weekStart}
                        />
                    </section>
                </div>

                <section className="panel">
                    <h2>Assign shift</h2>

                    <ShiftAssignmentForm
                        key={`${selectedEmployeeId}-${toDateString(weekStart)}`}
                        onSave={save}
                        saving={saving}
                        weekStart={weekStart}
                        disabled={
                            !selectedEmployeeId ||
                            availabilityLoading ||
                            shiftsLoading ||
                            Boolean(error)
                        }
                    />
                </section>
            </div>
        </>
    );
}