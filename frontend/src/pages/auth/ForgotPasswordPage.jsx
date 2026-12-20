import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema } from '../../schemas/authSchemas';
import { authService } from '../../services/authService';
import { useToast } from '../../context/ToastContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/forms/FormField';

export default function ForgotPasswordPage() {
  const { notify } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async ({ email }) => {
    try {
      await authService.forgotPassword(email);
      notify('Reset instructions sent if the account exists.', 'success');
    } catch (err) {
      notify(err.message || 'Unable to process request.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-bold text-navy-900">Forgot Password</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <FormField label="Account Email" error={errors.email?.message}>
            <input type="email" {...register('email')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <Button type="submit" variant="teal" className="w-full" disabled={isSubmitting}>Send Reset Link</Button>
        </form>
      </Card>
    </div>
  );
}
