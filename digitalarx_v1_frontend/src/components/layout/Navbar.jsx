import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function linkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function Navbar() {
  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.brand} end>
        digitalarx
      </NavLink>
      <nav className={styles.nav}>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
