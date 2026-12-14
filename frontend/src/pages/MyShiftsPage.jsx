import { useState } from "react";

import PageHeader from "../components/PageHeader";
import EmployeeSelect from "../components/EmployeeSelect";
import WeekNavigation from "../components/WeekNavigation";
import ShiftList from "../components/ShiftList";
import StatusMessage from "../components/StatusMessage";

import { useEmployees } from "../hooks/useEmployees";
import { useShifts } from "../hooks/useShifts";
import { useWeek } from "../hooks/useWeek";

export default function MyShiftsPage() {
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
        shifts,
        loading: shiftsLoading,
        error: shiftsError
    } = useShifts(selectedEmployeeId);

    const error = employeesError || shiftsError;

    return (
        <>
            <PageHeader
                title="My shifts"
                description="View your assigned shifts for the selected week."
            />

            <section className="panel">
                <EmployeeSelect
                    employees={employees}
                    selectedId={selectedEmployeeId}
                    onChange={setSelectedEmployeeId}
                    disabled={employeesLoading}
                />
            </section>

            <StatusMessage
                message={
                    error
                        ? { type: "error", text: error }
                        : null
                }
            />

            <WeekNavigation
                weekStart={weekStart}
                onPrevious={previousWeek}
                onNext={nextWeek}
                onReset={resetWeek}
            />

            <section className="panel">
                <h2>Assigned shifts</h2>

                {!error && (
                    <ShiftList
                        shifts={shifts}
                        loading={shiftsLoading}
                        employeeSelected={
                            Boolean(selectedEmployeeId)
                        }
                        weekStart={weekStart}
                    />
                )}
            </section>
        </>
    );
}