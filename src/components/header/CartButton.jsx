import { BsCartFill } from "react-icons/bs";
import { Link } from "react-router";

function CartButton({ cartCount = 2 }) {
  const displayedCount = cartCount > 99 ? "99+" : cartCount;

  return (
    <Link
      to="/cart"
      aria-label={`Cart with ${cartCount} items`}
      className="relative  flex shrink-0 items-end gap-1 rounded-sm border border-transparent px-2 py-1 text-white hover:border-white"
    >
      <div className="relative">
        <BsCartFill size={27} aria-hidden="true" className="mt-1" />

        {cartCount > 0 && (
          <span className=" absolute right-[.17rem] top-[.4rem] flex min-h-5 min-w-5 items-center justify-center rounded-full text-slate-900  text-[14px] font-bold ">
            {displayedCount}
          </span>
        )}
      </div>

      <span className=" text-[10px] font-semibold lg:block">
        Cart
      </span>
    </Link>
  );
}

export default CartButton;