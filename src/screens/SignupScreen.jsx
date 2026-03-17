import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileShell from '../components/MobileShell';
import FormField from '../components/FormField';
import { setSession, setStoredUser } from '../utils/storage';

const DEFAULT_FORM = {
  fullName: '',
  phoneNumber: '',
  email: '',
  password: '',
  companyName: '',
  isAgency: 'yes'
};

export default function SignupScreen() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  const canSubmit = useMemo(() => {
    return (
      formState.fullName.trim() &&
      formState.phoneNumber.trim() &&
      formState.email.trim() &&
      formState.password.trim() &&
      formState.companyName.trim()
    );
  }, [formState]);

  const setField = (field) => (event) => {
    const value = event.target.value;
    setFormState((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formState.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!formState.phoneNumber.trim()) nextErrors.phoneNumber = 'Phone number is required';
    if (!formState.email.trim()) nextErrors.email = 'Email is required';
    if (!formState.password.trim()) nextErrors.password = 'Password is required';
    if (!formState.companyName.trim()) nextErrors.companyName = 'Company name is required';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStoredUser(formState);
    setSession(true);
    navigate('/profile', { replace: true });
  };

  return (
    <MobileShell>
      <div className="signup-layout">
        <h2 className="title">Create your PopX account</h2>

        <form className="form-stack" onSubmit={handleSubmit}>
          <FormField
            label="Full Name"
            required
            value={formState.fullName}
            onChange={setField('fullName')}
            placeholder="Marry Doe"
            error={errors.fullName}
          />

          <FormField
            label="Phone number"
            required
            value={formState.phoneNumber}
            onChange={setField('phoneNumber')}
            placeholder="Marry Doe"
            error={errors.phoneNumber}
          />

          <FormField
            label="Email address"
            required
            type="email"
            value={formState.email}
            onChange={setField('email')}
            placeholder="Marry Doe"
            error={errors.email}
          />

          <FormField
            label="Password"
            required
            type="password"
            value={formState.password}
            onChange={setField('password')}
            placeholder="Marry Doe"
            error={errors.password}
          />

          <FormField
            label="Company name"
            required
            value={formState.companyName}
            onChange={setField('companyName')}
            placeholder="Marry Doe"
            error={errors.companyName}
          />

          <fieldset className="radio-wrap">
            <legend>
              Are you an Agency?<span className="required-mark">*</span>
            </legend>
            <label>
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={formState.isAgency === 'yes'}
                onChange={setField('isAgency')}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="agency"
                value="no"
                checked={formState.isAgency === 'no'}
                onChange={setField('isAgency')}
              />
              No
            </label>
          </fieldset>

          <button className="btn btn-primary submit-bottom" type="submit" disabled={!canSubmit}>
            Create Account
          </button>
        </form>
      </div>
    </MobileShell>
  );
}
