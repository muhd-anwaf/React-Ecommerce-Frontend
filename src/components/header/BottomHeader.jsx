import { Menu } from "lucide-react";
import { Link } from "react-router";

function BottomHeader({ onOpenMenu }) {
  return (
    <div className="bg-slate-800 text-white">
      <nav className="mx-auto flex h-6 max-w-screen-2xl items-center gap-5 overflow-x-auto px-4 text-[10px]">
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex shrink-0 items-center gap-1 rounded-sm px-1 py-1 font-semibold hover:bg-slate-700"
        >
          <Menu size={15} />
          All
        </button>

        <Link
          to="/deals"
          className="shrink-0 whitespace-nowrap hover:underline"
        >
          Today's Deals
        </Link>

        <Link
          to="/customer-service"
          className="shrink-0 whitespace-nowrap hover:underline"
        >
          Customer Service
        </Link>

        <Link
          to="/sell"
          className="shrink-0 whitespace-nowrap hover:underline"
        >
          Sell
        </Link>

        <Link
          to="/registry"
          className="shrink-0 whitespace-nowrap hover:underline"
        >
          Registry
        </Link>
      </nav>
    </div>
  );
}

export default BottomHeader;