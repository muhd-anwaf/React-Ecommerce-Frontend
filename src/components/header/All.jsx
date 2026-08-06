import { X, UserRound } from "lucide-react";
import { Link } from "react-router";

const menuSections = [
  {
    title: "Trending",
    items: [
      { label: "Best Sellers", path: "/best-sellers" },
      { label: "New Releases", path: "/new-releases" },
      { label: "Movers and Shakers", path: "/trending" },
    ],
  },
  {
    title: "Shop by Category",
    items: [
      { label: "Electronics", path: "/electronics" },
      { label: "Fashion", path: "/fashion" },
      { label: "Home & Kitchen", path: "/home-kitchen" },
      { label: "Books", path: "/books" },
    ],
  },
  {
    title: "Help and Settings",
    items: [
      { label: "Your Account", path: "/signin" },
      { label: "Customer Service", path: "/customer-service" },
      { label: "Sign In", path: "/signin" },
    ],
  },
];

function All({ isOpen, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-200 transition ${
        isOpen ? "visible" : "invisible"
      }`}
    >
      {/* Dark overlay */}
      <button
        type="button"
        aria-label="Close all menu"
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Side drawer */}
      <aside
        aria-label="All navigation menu"
        className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
          <Link
            to="/signin"
            onClick={onClose}
            className="flex items-center gap-3 font-semibold"
          >
            <UserRound size={22} />
            Hello, sign in
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded p-1 hover:bg-slate-700"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="h-[calc(100%-56px)] overflow-y-auto">
          {menuSections.map((section) => (
            <section
              key={section.title}
              className="border-b border-slate-200 px-5 py-5"
            >
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                {section.title}
              </h2>

              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={`${section.title}-${item.label}`}>
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className="block rounded px-2 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </aside>
    </div>
  );
}

export default All;