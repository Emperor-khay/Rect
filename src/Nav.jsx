import { Link } from "react-router";
import Button from "./Button";

function Nav(){
    let token = "";
    return(
        <>
            <nav className="flex items-center justify-around p-5 dm-sans">
                {/* <!-- Logo --> */}
                <h1 className="text-4xl" id="text">
                    Petal & Poem
                </h1>

                {/* <!-- nav links --> */}
                <div className="flex gap-4 items-center">
                    <Link to={"/"}>
                        <button className="text-xl pb-1 pt-0.5 px-3 hover:bg-Deep-Espresso hover:text-Warm-Ivory hover:rounded-xl">Home</button>
                    </Link>

                    <Link to={"/shop"}>
                        <button className="text-xl pb-1 pt-0.5 px-3 hover:bg-Deep-Espresso hover:text-Warm-Ivory hover:rounded-xl">Shop Flowers</button>
                    </Link>

                    <Link>
                        <button className="text-xl pb-1 pt-0.5 px-3 hover:bg-Deep-Espresso hover:text-Warm-Ivory hover:rounded-xl">Collections</button>
                    </Link>

                    <Link to={"/story"}>
                        <button className="text-xl pb-1 pt-0.5 px-3 hover:bg-Deep-Espresso hover:text-Warm-Ivory hover:rounded-xl">Our Story</button>
                    </Link>

                    <Link>
                        <button className="text-xl pb-1 pt-0.5 px-3 hover:bg-Deep-Espresso hover:text-Warm-Ivory hover:rounded-xl">Contact</button>
                    </Link>
                </div>

                {/* <!-- Action Button --> */}
                {token == "" ? <Guest/>  : <Auth/>}
                
                

            </nav>    

        </>
    )
}

function Guest(){
    return(
        <div className="flex gap-2.5 items-center">

            <Button>
                Login
            </Button>

            <Button className="hover:bg-Sage-Green">
                Register
            </Button>
        </div>
    )
}

function Auth(){
    return(
        <Button>
            Shop Now
        
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 group-hover:text-Warm-Ivory">
                <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z" clipRule="evenodd" />
            </svg>
        </Button>

    )
}



export default Nav;