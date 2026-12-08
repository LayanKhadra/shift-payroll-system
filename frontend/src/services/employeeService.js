import { httpClient } from "./httpClient";

export const getEmployees = () =>
    httpClient
        .get("/employees")
        .then((response) => response.data);