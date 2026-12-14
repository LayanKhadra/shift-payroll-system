import { httpClient } from "./httpClient";

export function getShifts(employeeId) {
    return httpClient
        .get(`/employees/${employeeId}/shifts`)
        .then(response => response.data);
}

export function assignShift(shift) {
    return httpClient
        .post("/shifts", shift)
        .then(response => response.data);
}