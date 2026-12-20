import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../schemas/authSchemas';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROLE_DASHBOARD_MAP } from '../../utils/constants';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/forms/FormField';

export default function LoginPage() {
  const { login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values) => {
    try {
      const user = await login(values);
      notify('Signed in successfully.', 'success');
      const target = location.state?.from?.pathname || ROLE_DASHBOARD_MAP[user?.role] || '/student';
      navigate(target, { replace: true });
    } catch (err) {
      notify(err.message || 'Invalid credentials.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-navy-900">Sign in to Hunar Bridge</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">Access your role-authorized workspace.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Email" error={errors.email?.message}>
            <input type="email" {...register('email')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <FormField label="Password" error={errors.password?.message}>
            <input type="password" {...register('password')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs text-teal-600 hover:underline">Forgot password?</Link>
          </div>
          <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
        <p className="text-xs text-slate-500 mt-5 text-center">
          New to Hunar Bridge? <Link to="/register" className="text-teal-600 font-medium hover:underline">Create an account</Link>
        </p>
      </Card>
    </div>
  );
}
