import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span>✦</span>
        <div>
          <h2>Idleon</h2>
          <p>Next Step</p>
        </div>
      </div>

      <nav className="nav">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/planner">Planner</NavLink>
        <NavLink to="/characters">Characters</NavLink>
        <NavLink to="/systems">Systems</NavLink>
        <NavLink to="/import">Import</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;