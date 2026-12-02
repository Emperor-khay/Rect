export function CTA({primary="Explore Our Flowers", secondary ="Discover Our Story"}) {
    // console.log(props);
    return(
        <div className='flex '>
            <a href="" className="flex items-center rounded-xl px-5 border border-Deep-Espresso w-fit py-2 group hover:bg-Dusty-Rose hover:text-Warm-Ivory hover:border-Dusty-Rose transition-all ">
                {primary}
            </a>
            
            <a href="" className='border-b border-Deep-Espresso mx-5 my-2 hover:text-Dusty-Rose hover:border-b-Dusty-Rose'>{secondary}</a>
        </div>
    )
}