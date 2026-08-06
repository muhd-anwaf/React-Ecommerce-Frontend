import { Link } from "react-router";

function Orders(){
    return (
        <Link 
            to="/orders"
            className="shrink-0 hover:border px-2 py-1 rounded-sm">

            <span className="block text-[10px] text-slate-300">
                Returns
            </span>
            <span className="block text-[10px] font-semibold">
                & Orders
            </span>
        </Link>
    );
}
export default Orders;