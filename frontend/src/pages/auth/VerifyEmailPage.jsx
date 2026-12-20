import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authService } from '../../services/authService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function VerifyEmailPage() {
  const { token } = useParams();
  const [state, setState] = useState({ status: 'verifying', message: 'Verifying your email...' });

  useEffect(() => {
    authService
      .verifyEmail(token)
      .then(() => setState({ status: 'success', message: 'Your email has been verified.' }))
      .catch((err) => setState({ status: 'error', message: err.message || 'Verification link invalid or expired.' }));
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md text-center space-y-4">
        <h1 className="text-xl font-bold text-navy-900">Email Verification</h1>
        <p className="text-sm text-slate-600">{state.message}</p>
        <Link to="/login"><Button variant="primary">Go to Login</Button></Link>
      </Card>
    </div>
  );
}
