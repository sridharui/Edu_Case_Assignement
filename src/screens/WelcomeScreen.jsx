import { useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <MobileShell>
      <div className="welcome-layout">
        <div>
          <h1 className="title">Welcome to PopX</h1>
          <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        </div>

        <div className="actions-stack">
          <button className="btn btn-primary" type="button" onClick={() => navigate('/signup')}>
            Create Account
          </button>
          <button className="btn btn-secondary" type="button" onClick={() => navigate('/login')}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
