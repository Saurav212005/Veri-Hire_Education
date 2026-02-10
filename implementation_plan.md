# Implementation Plan - Educational Job Portal

## User Review Required
> [!IMPORTANT]
> **Database Structure**: You requested "two different database for employee and for students". I will implement this as **two separate database tables** (`students` and `employees`) within the existing relational database. This ensures strict separation of data while keeping the application architecture manageable.
> **Backend Changes**: I will modify the backend to support these new entities and add specific endpoints for them.
> **Styling**: I will use **Inline CSS** (via React `style` objects) as requested for professional styling.

## Proposed Changes

### Backend (`backend/src/main/java/com/jobintern`)

#### [NEW] `entity/Student.java`
- Fields: `id`, `username`, `password`, `collegeName`, `idProofPath`
- Table: `students`

#### [NEW] `entity/Employee.java`
- Fields: `id`, `username`, `password`, `companyName`, `companyEmail` (validation: no @gmail), `companyIdCardPath`
- Table: `employees`

#### [NEW] `repository/StudentRepository.java`
- JpaRepository for Student

#### [NEW] `repository/EmployeeRepository.java`
- JpaRepository for Employee

#### [MODIFY] `controller/AuthController.java`
- Add `@PostMapping("/signup/student")`
- Add `@PostMapping("/signup/employee")` with email validation logic
- Update login to handle role-based auth.

### Frontend (`frontend/src`)

#### [NEW] `components/Signup.jsx`
- Tabbed Interface: "Student" | "Employee"
- Student Form: Username, Password, ID Proof (file input)
- Employee Form: Username, Password, ID Proof, Company Gmail (validation checks `!email.includes('@gmail')`)
- API Calls to `/api/auth/signup/student` and `/api/auth/signup/employee`

#### [NEW] `components/Login.jsx`
- Fields: Username, Password, Role (Student/Employee) dropdown/radio
- API Call to `/api/auth/login`

#### [NEW] `pages/Home.jsx`
- Sections:
    - **Jobs**: List of dummy jobs
    - **Internships**: List of dummy internships
    - **Profile**: Display user details

#### [MODIFY] `App.jsx`
- Add Routes: `/`, `/login`, `/signup`, `/home`

## Verification Plan

### Automated Tests
- None currently exist for this specific logic.

### Manual Verification
1.  **Start Backend**: Run Spring Boot application.
2.  **Start Frontend**: Run `npm run dev`.
3.  **Test Student Cleanup**:
    - Enter valid details.
    - Check success popup.
    - Verify data in `students` table.
4.  **Test Employee Signup**:
    - Try email with `@gmail.com` -> Expect Error.
    - Try valid company email -> Expect Success.
    - Verify data in `employees` table.
5.  **Test Login**:
    - Login as Student -> Home.
    - Login as Employee -> Home.
6.  **Verify Home Page**:
    - Check Job and Internship listings are visible.
