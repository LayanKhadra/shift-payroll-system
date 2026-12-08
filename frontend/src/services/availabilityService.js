import { httpClient } from "./httpClient";

export const getAvailability = (employeeId) =>
    httpClient
        .get(`/employees/${employeeId}/availability`)
        .then((response) => response.data);

export const saveAvailability = (employeeId, availability) =>
    httpClient
        .post(`/employees/${employeeId}/availability`, availability)
        .then((response) => response.data);