import loginBackground from "../assets/login-background.png";
import LOGO from "../assets/3s-logo.svg";
import { AiFillThunderbolt } from "react-icons/ai";
import { FaCodeBranch } from "react-icons/fa6";
import { MdSecurity } from "react-icons/md";
import "animate.css";


export default function LeftLogin() {
  return (
    <div
          className="animate__animated animate__bounceInDown relative flex h-dvh w-[45%] flex-col overflow-hidden rounded-r-2xl border border-sky-300 bg-cover bg-center px-6 py-6 text-[#0b315f] shadow-xl"
          style={{ backgroundImage: `url(${loginBackground})` }}
        >
          <div >
            <img src={LOGO} alt="3S Secured Smart Systems" className="w-50" />
          </div>

          <div className="my-25 py-3">
            <h1 className="mb-4 text-[55px] font-bold leading-tight">
              Build software
              <br />
              that moves your business forward
            </h1>

            <div className="flex flex-col gap-[clamp(0.5rem,1.5dvh,1rem)]">
              <div className="flex items-center gap-5">
                <div className="flex h-[clamp(48px,6dvh,68px)] w-[clamp(48px,6dvh,68px)] shrink-0 items-center justify-center rounded-2xl border border-sky-300 bg-white">
                  <AiFillThunderbolt className="text-3xl text-[#2b73b8]" />
                </div>
                <div>
                  <h2 className="text-[clamp(0.95rem,1.8dvh,1.25rem)] font-semibold">Faster delivery</h2>
                  <p className="text-[clamp(0.8rem,1.5dvh,1.125rem)] text-slate-700">
                    Track projects and sprints in one place
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="flex h-[clamp(48px,6dvh,68px)] w-[clamp(48px,6dvh,68px)] shrink-0 items-center justify-center rounded-2xl border border-sky-300 bg-white">
                  <FaCodeBranch className="text-3xl text-[#2b73b8]" />
                </div>
                <div>
                  <h2 className="text-[clamp(0.95rem,1.8dvh,1.25rem)] font-semibold">Code integration</h2>
                  <p className="text-[clamp(0.8rem,1.5dvh,1.125rem)] text-slate-700">
                    Connects directly with GitHub and GitLab
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="flex h-[clamp(48px,6dvh,68px)] w-[clamp(48px,6dvh,68px)] shrink-0 items-center justify-center rounded-2xl border border-sky-300 bg-white">
                  <MdSecurity className="text-3xl text-[#2b73b8]" />
                </div>
                <div>
                  <h2 className="text-[clamp(0.95rem,1.8dvh,1.25rem)] font-semibold">Enterprise security</h2>
                  <p className="text-[clamp(0.8rem,1.5dvh,1.125rem)] text-slate-700">
                    Role-based access and encrypted data
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="shrink-0 text-sm text-slate-600">
            © 2026 3S. All rights reserved.
          </p>
        </div>

  )
}


