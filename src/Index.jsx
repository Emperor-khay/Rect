import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./Hero";
import { ShopByOccasion } from "./ShopByOccasion";
import {Wrapper} from "./SectionWrapper";

function Index(){
    let num1 = 100
    function add(){
        num1 ++;
        console.log(num1);
    }

    // let text = "oaifjoieor ";
    // console.log(text.length);
    // let array = ["diwue","aidoe","oioe"];
    // console.log(array.length);
    // console.log(array.indexOf("oioe"));
    
    // let badge;
    
    // if (num1 >= 18){
    //     badge = ""
    // }else{
    //     badge = "🔞"
    // }


    return(
        <>
        <Loader/>
        <Nav/>
        <Hero primary="View Shop" secondary="Contact Us" hero="Beautifully."/>

        <Wrapper title="Shop By Occasion">
            <ShopByOccasion/>
        </Wrapper>

        <Wrapper title="Button Counter">
            <button type="button" className="w-full p-5 border" onClick={add}>Click</button>
            <p className="text-8xl text-center">{num1}</p>
            <p className="text-8xl block">{num1 < 18 && "🔞"}</p>
        </Wrapper>

        <Wrapper title="Rubbish">dgidugduygdou</Wrapper>
        </>
    )
}

export default Index;