import logo from "../assets/3s-logo.svg";
import { Link } from "react-router";

export default function Header() {
  return (
    <>
      <header className="fixed top-0 left-0 z-50  flex h-32 w-full items-center justify-between border-b border-slate-100 bg-white px-8 shadow-sm">
        <div className="flex w-full items-center justify-between gap-6">
          <Link to="#" aria-label="3S Group home" className="shrink-0">
            <img
              src={logo}
              alt="3S — Secured Smart Systems"
              className="h-28 w-40 "
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-8 "
          >
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              3S Group
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Software
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Security
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Clients
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Partners
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Media
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Careers
            </Link>
            <Link to="#" className="text-lg text-gray-500 hover:text-[#12385f]">
              Contact Us
            </Link>
          </nav>

          <Link
            to="#"
            lang="ar"
            aria-label="العربية"
            className="shrink-0 text-lg font-bold text-[#12385f] hover:text-sky-500"
          >
            AR
          </Link>
        </div>
      </header>
       <div className="h-32" aria-hidden="true" /> {/*//ديفايه فاضيه علي شان ا */}
    </>
  );
}
