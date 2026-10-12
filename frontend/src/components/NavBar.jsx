import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <nav>
            <strong>Shift Payroll</strong>
            <NavLink to="/availability">My availability</NavLink>
            <NavLink to="/assign-shift">Assign shift</NavLink>
            <NavLink to="/shifts">My shifts</NavLink>
        </nav>
    );
}

export default NavBar;