export function Wrapper({title, children}){
    console.log(title);
    
    return(
        
        <section className="my-20 bg-Champagne-Beige rounded-lg p-20 ">
        <h1 className="text-center text-4xl mb-10"> {title}</h1>        
            {children}
        </section>
        
    )
}