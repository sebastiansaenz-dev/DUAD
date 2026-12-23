import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import styles from './styles/Navbar.module.css';



const Navbar = () => {
    const navigate = useNavigate()
    const { user, logout } = useUser()

    const handleLogout = () => {
        logout()
        navigate('/')
    }


    const navItems = [
        { to: "/profile", label: "Profile" },
        { to: "/workout", label: "Workout" },
        { to: "/exercises", label: "Exercises" },
        { to: "/routines", label: "Routines" },

    ]

    return (
        <nav className={styles["navbar"]}>
            <div className={styles["logo-container"]}>
                <Link className={styles["logo-link"]} to="/">FitTracker</Link>
            </div>
            <div className={styles["nav-links-container"]}>
                {navItems.map((item: { to: string, label: string }) => (
                    <NavLink key={item.to} className={({ isActive }: { isActive: boolean }) =>
                        isActive ? `${styles["nav-link"]} ${styles["nav-link-active"]}` : styles["nav-link"]
                    } to={item.to}>{item.label}</NavLink>
                ))}
            </div>
            <div className={styles["user-container"]}>
                <button className={styles["user-button"]} onClick={user ? handleLogout : ()  => navigate('/register')}>
                    {user ? "Logout" : "Register"}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;