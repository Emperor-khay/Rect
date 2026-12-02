function Loader(){
    let title = "Petal and Poems";
    return(
        <>
            <div className="absolute inset-0 h-screen bg-Deep-Espresso justify-center items-center hidden z-999" id="loader">
                <div className="w-1/2 h-fit rounded-full bg-Warm-Ivory">
                    {/* <img src="./images/Peta_&_Poem_Logo.png" alt="" className="animate-pulse" h-full="true" w-full="true"/> */}
                    <h1>{title}</h1>
                </div>
            </div>

        </>

    )
}

export default Loader;