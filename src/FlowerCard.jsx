export function Card({title, image, description}){
    // console.log(props);
    return(
        <div className="bg-Warm-Ivory block max-w-sm p-6 border border-default rounded-base shadow-xs">
            <div className='w-[300px] h-[300px] mx-auto'>
                <img className="rounded-base w-full h-full" src={image} alt="" />
            </div>
            <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">{title}</h5>
            <p className="mb-6 text-body">{description}</p>
        </div>

    )
}