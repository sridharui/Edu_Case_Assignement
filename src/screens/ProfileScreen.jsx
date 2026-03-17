import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';
import { clearSession, getStoredUser } from '../utils/storage';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const user = useMemo(() => getStoredUser(), []);

  const displayName = user?.fullName || 'Marry Doe';
  const displayEmail = user?.email || 'marrydoe@gmail.com';

  const handleLogout = () => {
    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <MobileShell>
      <div className="profile-layout">
        <h2 className="profile-title">Account Settings</h2>

        <section className="profile-card">
          <div className="profile-header">
            <div className="avatar-wrap" aria-hidden="true">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                alt=""
              />
              <span className="camera-dot">📷</span>
            </div>

            <div>
              <p className="profile-name">{displayName}</p>
              <p className="profile-email">{displayEmail}</p>
            </div>
          </div>

          <p className="profile-about">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </section>
      </div>
    </MobileShell>
  );
}
