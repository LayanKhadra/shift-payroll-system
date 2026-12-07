function EmployeeSelect({
                            employees,
                            selectedId,
                            onChange,
                            disabled = false
                        }) {
    return (
        <label>
            Employee
            <select
                value={selectedId}
                onChange={event => onChange(event.target.value)}
                disabled={disabled}
            >
                <option value="">Select an employee</option>

                {employees.map(employee => (
                    <option key={employee.id} value={employee.id}>
                        {employee.name}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default EmployeeSelect;