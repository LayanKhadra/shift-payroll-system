# How to Run Cypress E2E Tests

## Project: Shift-Based Payroll System

This guide explains how to run the automated end-to-end tests for the Employee Availability feature.

The tests use:

- PostgreSQL running in Docker
- Spring Boot backend
- React frontend
- Cypress for end-to-end testing

**Important:** These tests should run against the local development database, not the production database on Fontys EduCloud.

## Step 1 — Start Docker Database

Open Docker Desktop and wait until Docker is running.

Open a terminal in IntelliJ and execute:

```powershell
cd "C:\Dev\shift payroll system\shift-payroll-system"
docker compose up -d
```

Check that the database container is running:

```powershell
docker ps
```

The `payroll-db` container should appear.

## Step 2 — Start Spring Boot Backend

Open a **new terminal** in IntelliJ:

```powershell
cd "C:\Dev\shift payroll system\shift-payroll-system\backend"
```

Load the local database password from the `.env` file:

```powershell
$env:DB_PASSWORD = (Get-Content ..\.env | Where-Object { $_ -match '^\s*POSTGRES_PASSWORD=' } | Select-Object -First 1) -replace '^\s*POSTGRES_PASSWORD=', ''
```

Make sure the backend uses the local database:

```powershell
$env:DB_URL = "jdbc:postgresql://localhost:5432/payrolldb"
```

Start Spring Boot:

```powershell
.\gradlew.bat bootRun
```

Keep this terminal running.

To check the backend, open:

http://localhost:8080/employees

You should see a JSON list of employees.

## Step 3 — Start React Frontend

Open another **new terminal**:

```powershell
cd "C:\Dev\shift payroll system\shift-payroll-system\frontend"
npm run dev
```

Keep this terminal running.

Open the availability page:

http://localhost:5173/availability

Check that the employee dropdown loads correctly.

## Step 4 — Run Cypress Tests

Open another **new terminal**:

```powershell
cd "C:\Dev\shift payroll system\shift-payroll-system\frontend"
npx cypress open
```

In Cypress:

1. Select **E2E Testing**.
2. Choose **Chrome**.
3. Open `availability.cy.js`.
4. Cypress will run the tests automatically.

The tests check that an employee can be selected and valid availability can be saved.

## Step 5 — Check Test Results

A green checkmark means the test passed.

The save-availability test checks:

- Employee Sarah Okonkwo is selected.
- Monday is selected.
- Start time is 09:00.
- End time is 17:00.
- Backend returns HTTP 201.
- Frontend displays "Availability saved."

Take a screenshot of the passing tests for the QA portfolio.

## Troubleshooting

### Error: Cannot reach the server

The backend may not be running.

Check:

http://localhost:8080/employees

Restart the Spring Boot backend if necessary.

### Error: Database connection failed

Check that Docker Desktop is running and execute:

```powershell
docker ps
```

Also verify that `DB_PASSWORD` is loaded correctly.

### Error: Cypress cannot open the frontend

Make sure the React frontend is running:

```powershell
npm run dev
```

### Error: Expected undefined to equal 200

This usually means the employee API request failed.

Check that:

- Docker PostgreSQL is running.
- Spring Boot is running on port 8080.
- React is running on port 5173.
- The `/employees` endpoint responds successfully.

## Important Notes

- Keep Docker, backend, and frontend running while Cypress executes.
- Use separate terminals for the backend, frontend, and Cypress.
- Do not use production database credentials when running automated tests.
- The save-availability test creates real records in the local development database. Running it repeatedly may create duplicate availability entries.

## Test File Location

The Cypress test code is located at:

`frontend/cypress/e2e/availability.cy.js`

## Purpose

This testing process provides Quality Assurance evidence that the Employee Availability feature works across the React frontend, Spring Boot backend, and PostgreSQL database.