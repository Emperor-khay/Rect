import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./Hero";

function Index(){
    let num1 = 3
    function add(){
        num1 ++;
        console.log(num1);
    }
    return(
        <>
        <Loader/>
        <Nav/>
        <Hero primary="View Shop" secondary="Contact Us" hero="Beautifully."/>
        <button type="button" className="w-full p-5 border" onClick={add}>Click</button>
        <p className="text-8xl text-center">{num1}</p>
        </>
    )
}

export default Index;