import { Link } from "react-router";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import { IoMdMail } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="w-full bg-[#2d70b8] px-8 pt-14 pb-6 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <h2 className="mb-5 text-2xl font-bold">3S Security</h2>
          <div className="mb-4 flex items-start gap-4 text-lg">
            <FaPhone className="mt-1 shrink-0" />
            <p>
              +20223546458 / +20223546153 /
              <br />
              +201221662228 / Fax: +20223546035
            </p>
          </div>
          <div className="mb-4 flex items-center gap-4 text-lg">
            <IoMdMail className="shrink-0 text-2xl" />
            <p>info@3segypt.com</p>
          </div>
          <div className="flex items-start gap-4 text-lg">
            <MdLocationOn className="mt-1 shrink-0 text-2xl" />
            <p>Building 54 Ahmed Fakhry Street, Nasr City, Cairo, Egypt</p>
          </div>
        </div>

        <div>
          <h2 className="mb-5 text-2xl font-bold">3S Software</h2>
          <div className="mb-4 flex items-start gap-4 text-lg">
            <FaPhone className="mt-1 shrink-0" />
            <p>
              +20223520368 / +20223520053 /
              <br />
              +201221662228 / Fax: +20226714498
            </p>
          </div>
          <div className="mb-4 flex items-center gap-4 text-lg">
            <IoMdMail className="shrink-0 text-2xl" />
            <p>software@3segypt.com</p>
          </div>
          <div className="flex items-start gap-4 text-lg">
            <MdLocationOn className="mt-1 shrink-0 text-2xl" />
            <p>Building 8 Ahmed Fakhry Street, Nasr City, Cairo, Egypt</p>
          </div>
        </div>

        <div className="md:pl-8">
          <h2 className="mb-5 text-2xl font-bold">FOLLOW US ON</h2>
          <div className="flex gap-4">
            <Link
              to="#"
              aria-label="Facebook"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#17466f] bg-white text-xl text-[#17466f]"
            >
              <FaFacebookF />
            </Link>
            <Link
              to="#"
              aria-label="LinkedIn"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#17466f] bg-white text-xl text-[#17466f]"
            >
              <FaLinkedinIn />
            </Link>
          </div>
        </div>
      </div>

      <nav className="mx-auto mt-16 flex max-w-7xl flex-wrap items-center justify-center gap-6 text-lg">
        <Link to="#" className="font-bold">
          HOME
        </Link>
        <Link to="#">3S GROUP</Link>
        <Link to="#">SERVICES</Link>
        <Link to="#">PRODUCT</Link>
        <Link to="#">CLIENTS</Link>
        <Link to="#">PARTNERS</Link>
        <Link to="#">MEDIA</Link>
        <Link to="#">CAREER</Link>
        <Link to="#">CONTACT US</Link>
      </nav>

      <div className="mx-auto mt-16 max-w-7xl border-t border-white/30 pt-5 text-center text-sm">
        Secured Smart Systems © 2023 All Rights Reserved
      </div>
    </footer>
  );
}