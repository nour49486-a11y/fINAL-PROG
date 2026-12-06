import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import LeftLogin from "../compounent/LeftLogin";
import { domain } from "../store";

export default function ForgetPass() {
  const navigate = useNavigate();
  const resetCode = new URLSearchParams(window.location.search).get("code");

  const emailSchema = Yup.object({
    email: Yup.string().trim().email("Enter a valid email").required("Email is required"),
  });

  const passwordSchema = Yup.object({
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    passwordConfirmation: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Please confirm your password"),
  });

  const sendResetLink = (values, { setSubmitting, resetForm }) => {
    axios
      .post(domain + "/api/auth/forgot-password", { email: values.email.trim() })
      .then(() => {
        toast.success("If an account exists for this email, a reset link has been sent.");
        resetForm();
      })
      .catch((error) => {
        toast.error(error.response?.data?.error?.message || "Could not send the reset link. Please try again.");
      })
      .finally(() => setSubmitting(false));
  };

  const resetPassword = (values, { setSubmitting }) => {
    axios
      .post(domain + "/api/auth/reset-password", {
        code: resetCode,
        password: values.password,
        passwordConfirmation: values.passwordConfirmation,
      })
      .then(() => {
        toast.success("Your password has been reset. Please sign in.");
        navigate("/login");
      })
      .catch((error) => {
        toast.error(error.response?.data?.error?.message || "The reset link is invalid or expired. Request a new one.");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="h-dvh w-full overflow-hidden font-bold">
      <div className="flex h-full w-full overflow-hidden">
        <LeftLogin />
        <div className="flex h-full min-h-0 w-[55%] flex-col overflow-y-auto px-8 py-6 font-normal text-[#12385f] sm:px-12">
          <div className="mb-5 text-right">
            <Link to="/login" className="text-sky-600">Back to sign in</Link>
          </div>

          <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-4">
            {resetCode ? (
              <>
                <h1 className="text-4xl font-bold">Reset password</h1>
                <p className="mb-6 mt-2 text-slate-500">Enter your new password twice to confirm it.</p>
                <Formik
                  initialValues={{ password: "", passwordConfirmation: "" }}
                  validationSchema={passwordSchema}
                  onSubmit={resetPassword}
                >
                  {({ isSubmitting }) => (
                    <Form className="space-y-4">
                      <label className="block font-medium">
                        New password
                        <Field
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Enter a new password"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                        />
                        <ErrorMessage name="password" component="p" className="mt-1 text-sm text-red-500" />
                      </label>

                      <label className="block font-medium">
                        Confirm new password
                        <Field
                          name="passwordConfirmation"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Re-enter your new password"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                        />
                        <ErrorMessage name="passwordConfirmation" component="p" className="mt-1 text-sm text-red-500" />
                      </label>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn h-13.75 w-full rounded-xl bg-sky-500 text-xl font-semibold text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? "Resetting..." : "Reset password"}
                      </button>
                    </Form>
                  )}
                </Formik>
              </>
            ) : (
              <>
                <h1 className="text-4xl font-bold">Forgot password?</h1>
                <p className="mb-6 mt-2 text-slate-500">
                  Enter the email address linked to your account and we’ll send you a link to reset your password.
                </p>
                <Formik
                  initialValues={{ email: "" }}
                  validationSchema={emailSchema}
                  onSubmit={sendResetLink}
                >
                  {({ isSubmitting }) => (
                    <Form className="space-y-4">
                      <label className="block font-medium">
                        Email address
                        <Field
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.com"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                        />
                        <ErrorMessage name="email" component="p" className="mt-1 text-sm text-red-500" />
                      </label>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn h-13.75 w-full rounded-xl bg-sky-500 text-xl font-semibold text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? "Sending..." : "Send reset link"}
                      </button>

                      <p className="pt-2 text-center text-slate-500">
                        Remember your password? <Link to="/login" className="text-sky-600">Sign in</Link>
                      </p>
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
