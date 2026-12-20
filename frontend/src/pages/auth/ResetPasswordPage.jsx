import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordSchema } from '../../schemas/authSchemas';
import { authService } from '../../services/authService';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/forms/FormField';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async ({ password }) => {
    try {
      await authService.resetPassword({ token, password });
      notify('Password updated. Please sign in.', 'success');
      navigate('/login');
    } catch (err) {
      notify(err.message || 'Reset failed.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-bold text-navy-900">Reset Password</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <FormField label="New Password" error={errors.password?.message}>
            <input type="password" {...register('password')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <FormField label="Confirm Password" error={errors.confirmPassword?.message}>
            <input type="password" {...register('confirmPassword')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <Button type="submit" variant="teal" className="w-full" disabled={isSubmitting}>Update Password</Button>
        </form>
      </Card>
    </div>
  );
}
