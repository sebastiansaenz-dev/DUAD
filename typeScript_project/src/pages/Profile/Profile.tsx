import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import styles from "./styles/Profile.module.css";

const Profile = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };



  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Your Account</p>
        <div className={styles.titleRow}>
          <svg
            className={styles.titleIcon}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <h1 className={styles.title}>Profile</h1>
        </div>
      </header>

      {!user ? (
        <section className={styles.card}>
          <p className={styles.empty}>No account yet.</p>
          <Link className={styles.emptyLink} to="/register">
            Register
          </Link>
        </section>
      ) : (
      <section className={styles.card}>
        <div className={styles.identity}>
          <div className={styles.identityText}>
            <h2 className={styles.displayName}>{user.name}</h2>
            <span className={styles.badge}>{user.level}</span>
          </div>
        </div>

        <dl className={styles.details}>
          <div className={styles.row}>
            <dt>Name</dt>
            <dd>{user.name}</dd>
          </div>
          <div className={styles.row}>
            <dt>Age</dt>
            <dd>{user.age}</dd>
          </div>
          <div className={styles.row}>
            <dt>Level</dt>
            <dd>{user.level}</dd>
          </div>
          <div className={styles.row}>
            <dt>Weekly routine</dt>
            <dd>
              {user.weeklyRoutine.name !== ""
                ? user.weeklyRoutine.name
                : "None assigned"}
            </dd>
          </div>
        </dl>
      </section>
      )}
      {user && (
        <div className={styles["logout-button-container"]}>
          <button
            type="button"
            className={styles["logout-button"]}
            onClick={handleLogout}
          >
            Logout
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles["logout-icon"]}
              aria-hidden="true"
            >
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            </svg>
          </button>
        </div>
      )}

    </div>
  );
};

export default Profile;
