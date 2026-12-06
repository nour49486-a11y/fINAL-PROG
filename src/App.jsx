import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import AuthLayout from "./layout/AuthLayout";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";
import MainPage from "./pages/MainPage";
import RequestAss from "./pages/RequestAss";
import ForgetPass from "./pages/ForgetPass";
export default function () {
  return (
    <div
      className="w-full h-dvh font-[Manrope] overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      data-theme="light"
    >
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthLayout />}>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="forget" element={<ForgetPass/>} />
            <Route path="activate" element={<RequestAss/>} />
          </Route>
          <Route path="/main">
            <Route path="Admin" element={<MainPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
