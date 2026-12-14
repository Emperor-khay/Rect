import { Link } from "react-router"
import Button from "./Button"

export const Error404 = ()=>{
    return(
        <div className="h-screen flex flex-col gap-10 text-Deep-Espresso justify-center items-center bg-Warm-Ivory">
            <h1 className="text-4xl">404</h1>
            <h1 className="text-3xl">Page Not Found</h1>
            <p>click this link to go back to homepage</p>

            <Link to={"/"}>
                <Button>
                    Home
                </Button>
            </Link>
        </div>
    )
}