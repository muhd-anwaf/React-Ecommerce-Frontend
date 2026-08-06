import excom_logo from "../../assets/excom_logo.png"
import { Link } from "react-router";
import LocationModal from "./LocationModal";
import SearchBar from "./SearchBar";
import SignInMenu from "./SignInMenu";
import Orders from "./Orders";
import CartButton from "./CartButton";



function TopHeader () {

    return (
        <div className="bg-slate-900 text-white">
            <div className="h-10 text-sm mx-auto flex max-w-screen-2xl items-center  py-2 px-4 ">
                <div className="shrink-0 hover:border"><Link to="/"><img className="h-8 w-auto object-contain" src={excom_logo}/></Link></div>
                
                <LocationModal/>
         
                <SearchBar />

                <SignInMenu/>

                <Orders/>

                <CartButton/>

                

            </div>

        </div>
    )

}

export default TopHeader ;
