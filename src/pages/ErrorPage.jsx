import { Link } from "react-router";
import { TbFaceIdError } from "react-icons/tb";
import logo from "../assets/excom_logo.png"


function ErrorPage() {
  return (
    <main className="flex min-h-screen flex-col items-center  bg-slate-400 px-4 text-center">
        <Link to="/" className="inline-block py-5">
          <img
            src={logo}
            alt="Ex.coM logo"
            className="mx-auto h-15 w-auto object-contain "
          />
        </Link>
      <TbFaceIdError className="text-5xl  "/>
      <h1 className="text-6xl font-bold text-slate-900">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-slate-800">
        Page not found
      </h2>

      <p className="mt-2 text-slate-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-md bg-slate-900 px-5 py-2 text-white hover:bg-slate-700"
      >
        Go to Home
      </Link>
    </main>
  );
}

export default ErrorPage;