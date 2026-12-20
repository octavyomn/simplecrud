"use client";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';
export default function Home() {
  const formik = useFormik({
    initialValues: {
      fullname: '',
      email: '',
      mobile: '',
    },
    validationSchema: Yup.object({
      fullname: Yup.string().required('Full name is required'),
      email: Yup.string().email('Invalid email address').required('Email is required'),
      mobile: Yup.string()
        .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
        .required('Mobile number is required'),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      try {
        const response = await fetch('/api/enquery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        const data = await response.json();
        if (!response.ok) {
          toast.error(data.message || 'Unable to submit your query.');
        } else {
          toast.success(data.message || 'Query submitted successfully');
          // router.replace(data.redirectTo || '/user');
          // router.refresh();
        }
      } catch (error) {
        setErrors({ general: 'An unexpected error occurred' });
      } finally {
        setSubmitting(false);
      }
    },
  });
  const fieldError = (field) =>
    formik.touched[field] || formik.submitCount > 0 ? formik.errors[field] : undefined;
  return (
    <>
      <form onSubmit={formik.handleSubmit} className="mt-6 space-y-4" autoComplete="on" noValidate>
        <div className="space-y-1.5">
            <Label htmlFor="fullname" className="flex items-center gap-2 text-sm font-medium">
              {/* <UserRound className="size-4 text-[#66847d]" aria-hidden="true" /> */}
              Full name
            </Label>
            <Input
              type="text"
              name="fullname"
              value={formik.values.fullname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            aria-invalid={Boolean(fieldError('fullname'))}
            placeholder="Enter your full name"
              className="h-11"
            />
            {fieldError('fullname') && (
              <p className="text-sm text-destructive" role="alert">
                {fieldError('fullname')}
              </p>
            )}
        </div>
        <div className="space-y-1.5">
            <Label htmlFor="fullname" className="flex items-center gap-2 text-sm font-medium">
              {/* <UserRound className="size-4 text-[#66847d]" aria-hidden="true" /> */}
              Email
            </Label>
            <Input
              type="text"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            aria-invalid={Boolean(fieldError('email'))}
            placeholder="Enter your email"
              className="h-11"
            />
            {fieldError('email') && (
              <p className="text-sm text-destructive" role="alert">
                {fieldError('email')}
              </p>
            )}
        </div>
        <div className="space-y-1.5">
            <Label htmlFor="fullname" className="flex items-center gap-2 text-sm font-medium">
              {/* <UserRound className="size-4 text-[#66847d]" aria-hidden="true" /> */}
              Mobile
            </Label>
            <Input
              type="text"
              name="mobile"
              value={formik.values.mobile}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            aria-invalid={Boolean(fieldError('mobile'))}
            placeholder="Enter your mobile number"
              className="h-11"
            />
            {fieldError('mobile') && (
              <p className="text-sm text-destructive" role="alert">
                {fieldError('mobile')}
              </p>
            )}
        </div>
        <Button className="w-full" size="lg" type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'Submitting…' : 'Submit'}
        </Button>
        
    </form>
    </>
  );
}