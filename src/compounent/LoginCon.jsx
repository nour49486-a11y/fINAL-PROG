import axios, { Axios } from "axios";
import { Field, Formik, Form, ErrorMessage } from "formik";
import { MdEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { data, Link, useNavigate } from "react-router";
import * as Yup from "yup";
import { domain } from "../store";
import toast from "react-hot-toast";

export default function LoginCon() {
  const navigate = useNavigate();

  const loginCheck = (values) => {
    // console.log(values);
    let data = {
      identifier: values.email,
      password: values.password,
    };

    let endpoint = "auth/local";
    let url = `${domain}/api/${endpoint}`;

    axios
      .post(url, data)

      .then((res) => {
        localStorage.setItem("jwt", res.data.jwt);

        let role = res.data?.user?.system_role;
        let isActive = res.data?.user?.confirmed;
        if (isActive == true) {
          if (role == "admin") {
            toast.success(`login success`);
            navigate(`/main/Admin`);
            console.log(res.data);
          } else if (role == "employee") {
            toast.success(`login success`);
            window.location.href = "https://www.3segypt.com/";
            console.log(res.data);
          }
        } else if (isActive == false) {
          navigate(`/activate`);
          toast.error(`please activate the email`);
        }
      })

      .catch((err) => {
        console.log(err);
        toast.error(`invalid email or password`);
      });
  };

  const initialValues = {
    email: "",
    password: "",
  };

  const validatioSchema = Yup.object({
    email: Yup.string().required().email(),
    password: Yup.string().required(),
  });

  return (
    <div className="flex h-full min-h-0 w-[55%] flex-col justify-center gap-10 px-8 py-4 font-normal text-[#12385f] animate__animated animate__backInRight">
      <h1 className="text-[55px] leading-tight">
        Welcome to <br />
        <b className="text-sky-500">S</b>ecured{" "}
        <b className="text-sky-500">S</b>mart <b className="text-sky-500">S</b>
        ystems
      </h1>
      <p className="mt-2 text-[20px] text-slate-500">
        Sign in to access your account and projects
      </p>
      <Formik
        onSubmit={loginCheck}
        initialValues={initialValues}
        validationSchema={validatioSchema}
      >
        <Form className="mt-2 space-y-2">
          <div>
            <label className="mb-1 block text-[20px] font-medium">Email</label>
            <div className="flex h-13.75 items-center gap-4 rounded-xl border border-slate-300 px-5">
              <MdEmail className=" text-2xl text-sky-500" />
              <Field
                name="email"
                type="email"
                placeholder="name@3s.com"
                className="w-full bg-transparent text-[15px] text-slate-600 outline-none placeholder:text-slate-500"
              />
            </div>
            <ErrorMessage
              name="email"
              component={"p"}
              className="text-red-400"
            />
          </div>

          <div>
            <label className="block text-[20px] font-medium mb-2 ">
              Password
            </label>
            <div className="flex h-13.75 items-center gap-4 rounded-xl border border-slate-300 px-5">
              <TbLockPassword className="text-2xl text-sky-500" />
              <Field
                name="password"
                type="password"
                placeholder="••••"
                className="w-full bg-transparent text-[20px] text-slate-600 outline-none placeholder:text-gray-500"
              />
            </div>
            <ErrorMessage
              name="password"
              component={"p"}
              className="text-red-400"
            />
          </div>

          <div className="flex items-center justify-between text-[20px] text-slate-600">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="h-4.5 w-4.5" />
              Remember me
            </label>
            <Link to="/forget" className="text-blue-700">
              Forgot password?
            </Link>
          </div>

          <button
            className="h-13.75   btn  w-full rounded-xl bg-[#1b4e7d] text-xl font-semibold text-white "
            onClick={() => {}}
            type="submit"
          >
            Sign in
          </button>

          <div className="flex items-center gap-4 text-[15px] text-slate-400">
            <span className="h-px flex-1 bg-slate-300" />
            or continue with
            <span className="h-px flex-1 bg-slate-300" />
          </div>

          <div className="flex flex-col gap-2.5">
            <button className="btn w-full h-11.25 bg-white text-black border-[#e5e5e5]">
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
            </button>
            <button className="btn w-full h-11.25 bg-[#1A77F2] text-white border-[#005fd8]">
              <svg
                aria-label="Facebook logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
              >
                <path
                  fill="white"
                  d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"
                ></path>
              </svg>
              Login with Facebook
            </button>
            <button className="btn w-full h-11.25 bg-black text-white border-black">
              <svg
                aria-label="GitHub logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="white"
                  d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"
                ></path>
              </svg>
              Login with GitHub
            </button>
            <button className="btn w-full h-11.25 bg-[#0967C2] text-white border-[#0059b3]">
              <svg
                aria-label="LinkedIn logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
              >
                <path
                  fill="white"
                  d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z"
                  fillRule="evenodd"
                ></path>
              </svg>
              Login with LinkedIn
            </button>
          </div>

          <p className="text-center text-[clamp(0.85rem,1.3dvh,1.125rem)] text-slate-500">
            Don't have an account?{" "}
            <Link to="/activate" className="font-medium text-blue-700">
              Request access
            </Link>
          </p>
        </Form>
      </Formik>
    </div>
  );
}
