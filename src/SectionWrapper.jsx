export function Wrapper({title, children}){
    console.log(title);
    
    return(
        <>
        <h1 className="text-center text-4xl"> {title}</h1>
        <section className="m-20 bg-white rounded-lg p-20 flex justify-center">
            {children}
        </section>
        </>
    )
}