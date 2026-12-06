import Footer from "../compounent/Footer";
import Header from "../compounent/Header";
import Table from "../compounent/Table";
import bg from "../assets/3s-background-sides.svg";

import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { domain } from "../store";

export default function MainPage() {
  const initialValues = {
    FullName: "",
    Email: "",
    Phone: "",
    HireDate: "",
    Salary: "",
    Department: "",
    IsActive: true,
  };

  const validationSchema = Yup.object({
    FullName: Yup.string().trim().required("Full name is required"),

    Email: Yup.string().email("Enter a valid email").required("Email is required"),

    Phone: Yup.string()
      .matches(/^(01[0125][0-9]{8}|\+201[0125][0-9]{8})$/, "Enter a valid Egyptian phone number")
      .required("Phone number is required"),

    HireDate: Yup.date().required("Hire date is required"),

    Salary: Yup.number().typeError("Salary must be a number").min(0, "Salary cannot be negative").max(100000, "Salary cannot exceed 100000").required("Salary is required"),
   
    Department: Yup.string()
      .oneOf(["HR", "IT", "Developers", "Finance"], "Choose a department")
      .required("Department is required"),
    IsActive: Yup.boolean(),
  });

  const addEmployee = (values, { setSubmitting, resetForm }) => {
    const url = `${domain}/api/employees`;
    const data = {
      data: { ...values, Salary: Number(values.Salary) },
    };

    axios
      .post(url, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      })
      .then(() => {
        toast.success("Employee added successfully");
        resetForm();
        document.getElementById("my_modal_4")?.close();
      })
      .catch((error) => {
        toast.error(
          error.response?.data?.error?.message || "Could not add employee",
        );
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <>
      <Header />
      <div
        className="w-full min-h-[calc(100dvh-8rem)]   flex flex-col items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="container flex flex-col items-center ">
          <div className="w-full">
            <div className=" flex flex-col mt-5 gap-9 items-center">
              <div className="w-[80%]">
                <h1 className="text-5xl font-bold text-[#195284]">
                  Workspace/Admin
                </h1>
              </div>

              <div className="flex w-[79%] flex-row items-center gap-120 justify-between ">
                <div className="flex flex-col gap-3">
                  <h1 className="text-4xl text-[#12385f]">Admin page </h1>
                  <p className="pl-5 text-[#52718f]">
                    {" "}
                    View or Manage your company employee{" "}
                  </p>
                </div>

                <div className="flex  justify-center items-center">
                  <button
                    className="btn btn-info btn-xs rounded-4xl sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl  text-white"
                    onClick={() =>
                      document.getElementById("my_modal_4").showModal()
                    }
                  >
                    + Add Employee
                  </button>

                  <dialog id="my_modal_4" className="modal">
                    <div className="modal-box w-11/12 max-w-3xl rounded-3xl p-6 sm:p-8">
                      <h3 className="text-2xl font-bold text-[#12385f]">Add a new employee</h3>
                      <p className="mt-1 text-sm text-slate-500">Enter the employee details below.</p>
                      <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={addEmployee}
                      >
                        {({ isSubmitting }) => (
                        <Form className="mt-6 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                          {[
                            ["FullName", "Full name", "text", "Enter full name"],
                            ["Email", "Email address", "email", "name@example.com"],
                            ["Phone", "Phone number", "tel", "01xxxxxxxxx or +201xxxxxxxxx"],
                            ["HireDate", "Hire date", "date", ""],
                            ["Salary", "Salary", "number", "Enter salary"],
                          ].map(([name, label, type, placeholder]) => (
                            <label key={name} className="block">
                              <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
                              <Field
                                name={name}
                                type={type}
                                placeholder={placeholder}
                                min={name === "Salary" ? 0 : undefined}
                                max={name === "Salary" ? 100000 : undefined}
                                className="input input-bordered w-full rounded-xl focus:border-sky-500 focus:outline-sky-500"
                              />
                              <ErrorMessage name={name} component="span" className="mt-1 block text-xs text-red-500" />
                            </label>
                          ))}
                          <label className="block">
                            <span className="mb-1.5 block text-sm font-medium text-slate-700">Department</span>
                            <Field as="select" name="Department" className="select select-bordered w-full rounded-xl focus:border-sky-500 focus:outline-sky-500">
                              <option value="">Choose a department</option>
                              <option value="HR">HR</option>
                              <option value="IT">IT</option>
                              <option value="Developers">Developers</option>
                              <option value="Finance">Finance</option>
                            </Field>
                            <ErrorMessage name="Department" component="span" className="mt-1 block text-xs text-red-500" />
                          </label>
                          <label className="flex items-center gap-3 self-center rounded-xl border border-slate-200 px-4 py-3">
                            <Field type="checkbox" name="IsActive" className="checkbox checkbox-info checkbox-sm" />
                            <span className="text-sm font-medium text-slate-700">Active employee</span>
                          </label>
                          <div className="modal-action col-span-full mt-3 border-t border-slate-100 pt-4">
                            <button type="button" className="btn btn-ghost rounded-xl" onClick={() => document.getElementById("my_modal_4")?.close()}>Cancel</button>
                            <button type="submit" className="btn btn-info rounded-xl px-7 text-white" disabled={isSubmitting}>
                              {isSubmitting ? "Saving..." : "Save employee"}
                            </button>
                          </div>
                        </Form>
                        )}
                      </Formik>
                    </div>
                  </dialog>
                </div>
              </div>
            </div>
          </div>
          <Table />
        </div>
      </div>
      <Footer />
    </>
  );
}
