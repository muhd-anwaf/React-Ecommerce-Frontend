import { Link } from "react-router";
import { ChevronDown } from "lucide-react";

function SignInMenu() {
  return (
    <div className="group relative shrink-0">
      {/* Main sign-in link */}
      <Link
        to="/signin"
        className="flex items-end gap-1 rounded-sm border border-transparent px-2 py-1 text-white hover:border-white"
      >
        <span>
          <span className="block text-[10px] text-slate-300">
            Hello, sign in
          </span>

          <span className="block text-center text-[10px] font-semibold">
            Account 
          </span>
        </span>

        <ChevronDown
          size={14}
          className="mb-0.5 text-slate-300"
          aria-hidden="true"
        />
      </Link>

      {/* Invisible hover bridge */}
      <div className="absolute left-0 top-full hidden h-2 w-full group-hover:block" />

      {/* Dropdown */}
      <div className="invisible absolute right-0 top-[calc(100%+8px)] z-100 w-50 translate-y-1 rounded-md border border-slate-200 bg-white p-4 text-slate-900 opacity-0 shadow-xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <Link
          to="/signin"
          className="block w-full rounded-md bg-orange-400 px-2 py-2 text-center text-[10px] font-medium text-slate-900 hover:bg-orange-500"
        >
          Sign in
        </Link>

        <p className="mt-3 text-center text-[8px] text-slate-600 ">
          New customer?{" "}
          <Link
            to="/signin"
            className="text-[8px] font-medium text-blue-600 hover:text-orange-600 hover:underline"
          >
            Start here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignInMenu;