import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema } from '../../schemas/formSchemas';
import apiClient from '../../services/apiClient';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/forms/FormField';

export default function ContactPage() {
  const [status, setStatus] = useState(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values) => {
    setStatus(null);
    try {
      await apiClient.post('/contact', values);
      setStatus({ type: 'success', text: 'Your inquiry has been sent to the Hunar Bridge team.' });
      reset();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Unable to submit inquiry.' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-14">
      <Card>
        <h1 className="text-2xl font-bold text-navy-900">Contact Hunar Bridge</h1>
        <p className="text-sm text-slate-600 mt-1 mb-6">Reach out for university partnerships, corporate briefs, or support.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Full Name" error={errors.name?.message}>
            <input {...register('name')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <FormField label="Email" error={errors.email?.message}>
            <input {...register('email')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <FormField label="Subject" error={errors.subject?.message}>
            <input {...register('subject')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          <FormField label="Message" error={errors.message?.message}>
            <textarea rows={4} {...register('message')} className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </FormField>
          {status && (
            <p className={`text-sm ${status.type === 'success' ? 'text-teal-700' : 'text-rose-600'}`}>{status.text}</p>
          )}
          <Button type="submit" variant="teal" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
