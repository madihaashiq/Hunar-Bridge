import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema } from "../../schemas/authSchemas";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import FormField from "../../components/forms/FormField";

export default function RegisterPage() {
  const [params] = useSearchParams();

  const initialRole = ["student", "company", "mentor"].includes(
    params.get("role"),
  )
    ? params.get("role")
    : "student";

  const { register: registerUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: initialRole,
      fullName: "",
      organization: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      // Convert frontend fields to backend expected fields
      const payload = {
        email: values.email.trim().toLowerCase(),
        password: values.password,
        full_name: values.fullName.trim(),
        role:
          values.role === "student"
            ? "Student"
            : values.role === "company"
              ? "Company"
              : "Mentor",
      };

      // Company registration requires company_name
      if (values.role === "company" && values.organization?.trim()) {
        payload.company_name = values.organization.trim();
      }

      console.log("Registration payload:", {
        ...payload,
        password: "[HIDDEN]",
      });

      await registerUser(payload);

      notify("Account created successfully. Please sign in.", "success");

      navigate("/login");
    } catch (err) {
      console.error("Registration error:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Registration failed.";

      notify(message, "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-navy-900">
          Create your account
        </h1>

        <p className="text-sm text-slate-500 mt-1 mb-6">
          Join Hunar Bridge and connect with industry.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField label="Role" error={errors.role?.message}>
            <select
              {...register("role")}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
            >
              <option value="student">University Student</option>
              <option value="company">Industry Company</option>
              <option value="mentor">Mentor</option>
            </select>
          </FormField>

          <FormField label="Full Name" error={errors.fullName?.message}>
            <input
              {...register("fullName")}
              type="text"
              autoComplete="name"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              placeholder="Enter your full name"
            />
          </FormField>

          <FormField
            label="Organization / University (optional)"
            error={errors.organization?.message}
          >
            <input
              {...register("organization")}
              type="text"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              placeholder="University or company name"
            />
          </FormField>

          <FormField label="Email" error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              {...register("email")}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              placeholder="you@example.com"
            />
          </FormField>

          <FormField label="Password" error={errors.password?.message}>
            <input
              type="password"
              autoComplete="new-password"
              {...register("password")}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              placeholder="Minimum 8 characters"
            />
          </FormField>

          <Button
            type="submit"
            variant="teal"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </Button>
        </form>

        <p className="text-xs text-slate-500 mt-5 text-center">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-teal-600 font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
