import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';
import FormField from '../components/FormField';
import { getStoredUser, setSession } from '../utils/storage';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitError, setSubmitError] = useState('');

  const canSubmit = useMemo(() => email.trim().length > 0 && password.trim().length > 0, [email, password]);

  const handleLogin = (event) => {
    event.preventDefault();
    setSubmitError('');

    const storedUser = getStoredUser();
    if (!storedUser) {
      setSubmitError('No account found. Please create an account first.');
      return;
    }

    const isValid = storedUser.email.toLowerCase() === email.trim().toLowerCase() && storedUser.password === password;

    if (!isValid) {
      setSubmitError('Invalid email or password.');
      return;
    }

    setSession(true);
    navigate('/profile', { replace: true });
  };

  return (
    <MobileShell>
      <div className="auth-layout">
        <div>
          <h2 className="title">Signin to your PopX account</h2>
          <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        </div>

        <form className="form-stack" onSubmit={handleLogin}>
          <FormField
            label="Email Address"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email address"
          />

          <FormField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />

          {submitError && <p className="submit-error">{submitError}</p>}

          <button className="btn btn-disabled" type="submit" disabled={!canSubmit}>
            Login
          </button>
        </form>
      </div>
    </MobileShell>
  );
}
