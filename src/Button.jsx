export default function Button({children}){
    function test(){
        window.alert("Welcome");
    }
    return(
        <button onClick={test}  className="flex items-center rounded-xl px-5 border border-Deep-Espresso w-fit py-2 group hover:bg-Deep-Espresso hover:text-Warm-Ivory">
            {children}
        </button>
    )
}