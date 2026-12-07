import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <span className="brand-name">Shift Payroll</span>
                <span className="brand-description">
                    Workforce management
                </span>
            </div>

            <nav aria-label="Main navigation">
                <div className="nav-group">
                    <p className="nav-heading">Employee</p>

                    <NavLink to="/availability">
                        My availability
                    </NavLink>

                    <NavLink to="/shifts">
                        My shifts
                    </NavLink>
                </div>

                <div className="nav-group">
                    <p className="nav-heading">Management</p>

                    <NavLink to="/assign-shift">
                        Assign shifts
                    </NavLink>
                </div>
            </nav>
        </aside>
    );
}

export default NavBar;