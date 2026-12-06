import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Link } from "react-router";
import LeftLogin from "../compounent/LeftLogin";
import { domain } from "../store";

export default function RequestAss() {
  const initialValues = {
    FullName: "",
    Email: "",
    Phone: "",
    Department: "",
    Reason: "",
  };

  const validationSchema = Yup.object({
    FullName: Yup.string().trim().required("Full name is required"),
    Email: Yup.string().email("Enter a valid email").required("Email is required"),
    Phone: Yup.string()
      .matches(/^(01[0125][0-9]{8}|\+201[0125][0-9]{8})$/, "Enter a valid phone number")
      .required("Phone number is required"),
    Department: Yup.string()
      .oneOf(["HR", "IT", "Developers", "Finance"], "Choose a department")
      .required("Department is required"),
    Reason: Yup.string(),
  });

  const requestAccess = (values, { setSubmitting, resetForm }) => {
    const url = `${domain}/api/access-requests`;
    const data = { data: values };

    axios
      .post(url, data)
      .then(() => {
        toast.success("Your request has been sent");
        resetForm();
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response?.data?.error?.message || "Could not send request");
      })
      .finally(() => {
        setSubmitting(false);
      });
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
            <h1 className="text-4xl font-bold">Request access</h1>
            <p className="mb-6 mt-2 text-slate-500">
              Complete the form and we’ll send your request to the administrator.
            </p>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={requestAccess}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-3">
                  <label className="block font-medium">
                    Full name
                    <Field
                      name="FullName"
                      placeholder="Enter your full name"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                    />
                    <ErrorMessage name="FullName" component="p" className="text-sm text-red-500" />
                  </label>

                  <label className="block font-medium">
                    Work email
                    <Field
                      name="Email"
                      type="email"
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                    />
                    <ErrorMessage name="Email" component="p" className="text-sm text-red-500" />
                  </label>

                  <label className="block font-medium">
                    Phone number
                    <Field
                      name="Phone"
                      type="tel"
                      placeholder="01xxxxxxxxx"
                      className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                    />
                    <ErrorMessage name="Phone" component="p" className="text-sm text-red-500" />
                  </label>

                  <label className="block font-medium">
                    Department
                    <Field
                      as="select"
                      name="Department"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                    >
                      <option value="">Choose department</option>
                      <option value="HR">HR</option>
                      <option value="IT">IT</option>
                      <option value="Developers">Developers</option>
                      <option value="Finance">Finance</option>
                    </Field>
                    <ErrorMessage name="Department" component="p" className="text-sm text-red-500" />
                  </label>

                  <label className="block font-medium">
                    Reason for access
                    <Field
                      as="textarea"
                      name="Reason"
                      placeholder="Optional"
                      className="mt-2 min-h-20 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn h-13.75 w-full rounded-xl bg-sky-500 text-xl font-semibold text-white hover:bg-sky-600"
                  >
                    {isSubmitting ? "Sending..." : "Send request"}
                  </button>

                  <p className="pt-2 text-center text-slate-500">
                    Already have an account? <Link to="/login" className="text-sky-600">Sign in</Link>
                  </p>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
