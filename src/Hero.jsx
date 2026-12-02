import item1_bg from './assets/backgrounds/hero-background-1.png'
import item2_bg from './assets/backgrounds/hero-background-2.png'
import item3_bg from './assets/backgrounds/hero-background-3.png'
import item4_bg from './assets/backgrounds/hero-background-4.png'
import item5_bg from './assets/backgrounds/hero-background-5.png'
import item6_bg from './assets/backgrounds/hero-background-6.png'

import hero_img_1 from './assets/hero-images/hero-image-1.png'
import hero_img_2 from './assets/hero-images/hero-image-2.png'
import hero_img_3 from './assets/hero-images/hero-image-3.png'
import hero_img_4 from './assets/hero-images/hero-image-4.png'
import hero_img_5 from './assets/hero-images/hero-image-5.png'
import hero_img_6 from './assets/hero-images/hero-image-6.png'

import { CTA } from './HeroButton'

function Hero({hero, ...rest}){
    return(
        <>
            <div>
    
                <div id="default-carousel" className="relative" w-full="true" data-carousel="slide">
                    {/* <!-- Carousel wrapper --> */}
                    <div className="relative h-[70vh] overflow-hidden rounded-base">

                        {/* <!-- Item 1 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item1_bg +  ")", backgroundSize: 'cover' }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto'>
                                    <h1 className='text-8xl cormorant-garamond'>Let Flowers <br /> Say It <span className='text-Dusty-Rose italic'> {hero} </span></h1>
                                    <p className='text-xl dm-sans'>From spontaneous gestures to life's most <br /> meaningful celebrations, we create beautiful <br /> floral arrangements that make every moment special.</p>
                                   <CTA {...rest}/>
                                   {/* CTA("", "") */}
                                </div>

                                <div className=''>

                                    <img src={hero_img_1} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>
                        
                        {/* <!-- Item 2 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item2_bg +  ")", backgroundSize: 'cover',  }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto text-Warm-Ivory'>
                                    <h1 className='text-8xl cormorant-garamond'>A Little Beauty <br /> for Every Feeling.</h1>
                                    <p className='text-xl dm-sans'>Whether it's love, gratitude or celebration, <br />find the perfect bouquet for every occasion.</p>
                                    <CTA/>
                                </div>

                                <div className=''>

                                    <img src={hero_img_2} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>
                        {/* <!-- Item 1 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item1_bg +  ")", backgroundSize: 'cover',  }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto'>
                                    <h1 className='text-8xl cormorant-garamond'>Let Flowers <br /> Say It <span className='text-Dusty-Rose italic'> Beautifully. </span></h1>
                                    <p className='text-xl dm-sans'>From spontaneous gestures to life's most <br /> meaningful celebrations, we create beautiful <br /> floral arrangements that make every moment special.</p>
                                    <CTA/>
                                </div>

                                <div className=''>

                                    <img src={hero_img_1} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>
                        {/* <!-- Item 1 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item1_bg +  ")", backgroundSize: 'cover',  }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto'>
                                    <h1 className='text-8xl cormorant-garamond'>Let Flowers <br /> Say It <span className='text-Dusty-Rose italic'> Beautifully. </span></h1>
                                    <p className='text-xl dm-sans'>From spontaneous gestures to life's most <br /> meaningful celebrations, we create beautiful <br /> floral arrangements that make every moment special.</p>
                                    <CTA/>
                                </div>

                                <div className=''>

                                    <img src={hero_img_1} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>
                        {/* <!-- Item 1 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item1_bg +  ")", backgroundSize: 'cover',  }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto'>
                                    <h1 className='text-8xl cormorant-garamond'>Let Flowers <br /> Say It <span className='text-Dusty-Rose italic'> Beautifully. </span></h1>
                                    <p className='text-xl dm-sans'>From spontaneous gestures to life's most <br /> meaningful celebrations, we create beautiful <br /> floral arrangements that make every moment special.</p>
                                    <CTA/>
                                </div>

                                <div className=''>

                                    <img src={hero_img_1} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>
                        {/* <!-- Item 1 --> */}
                        <div className="hidden duration-700 ease-in-out h-full" style={{ backgroundImage: "url(" + item1_bg +  ")", backgroundSize: 'cover',  }} data-carousel-item>

                            <div className='flex justify-end h-full'>
 
                                {/* Text Section */}
                                <div className='flex justify-center flex-col gap-8 p-10 mx-auto'>
                                    <h1 className='text-8xl cormorant-garamond'>Let Flowers <br /> Say It <span className='text-Dusty-Rose italic'> Beautifully. </span></h1>
                                    <p className='text-xl dm-sans'>From spontaneous gestures to life's most <br /> meaningful celebrations, we create beautiful <br /> floral arrangements that make every moment special.</p>
                                    <CTA/>
                                </div>

                                <div className=''>

                                    <img src={hero_img_1} alt="" className='h-full w-full mask-l-from-50% mask-l-to-100%'/>
                                </div>
                            </div>
                            {/* <img src="/docs/images/carousel/carousel-1.svg" className="absolute block -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" w-full="true" alt="..."/> */}
                        </div>

                    </div>


                    {/* <!-- Slider indicators --> */}
                    <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
                        <button type="button" className="w-3 h-3 rounded-base" aria-current="true" aria-label="Slide 1" data-carousel-slide-to="0"></button>
                        <button type="button" className="w-3 h-3 rounded-base" aria-current="false" aria-label="Slide 2" data-carousel-slide-to="1"></button>
                        <button type="button" className="w-3 h-3 rounded-base" aria-current="false" aria-label="Slide 3" data-carousel-slide-to="2"></button>
                        <button type="button" className="w-3 h-3 rounded-base" aria-current="false" aria-label="Slide 4" data-carousel-slide-to="3"></button>
                        <button type="button" className="w-3 h-3 rounded-base" aria-current="false" aria-label="Slide 5" data-carousel-slide-to="4"></button>
                    </div>
                    
                </div>


            </div>

        </>
    )
}

export default Hero;