import img1 from './assets/section-images/img-1.jpg'
import img2 from './assets/section-images/img-2.jpg'
import img3 from './assets/section-images/img-3.jpg'
import img4 from './assets/section-images/img-4.jpg'
import Button from './Button'
import { Card } from './FlowerCard'

export function ShopByOccasion(){
    const Items = [
        {
            id:1,
            image:img1,
            title: "Love & Romance",
            description: "For the moments that make your heart bloom."
        },
        {
            id:2,
            image:img2,
            title: "Birthdays",
            description: "Make their special day even brighter."
        },
        {
            id:3,
            image:img3,
            title: "Sympathy & Comfort",
            description: "A gentle expression of love and support."
        },
        {
            id:4,
            image:img4,
            title: "Just Because",
            description: "Because happiness needs no special occasion."
        },
        {
            id:5,
            image:img4,
            title: "Just Because",
            description: "Because happiness needs no special occasion."
        },
        {
            id:6,
            image:img4,
            title: "Just Because",
            description: "Because happiness needs no special occasion."
        },
        {
            id:7,
            image:img4,
            title: "Just Because",
            description: "Because happiness needs no special occasion."
        },

    ]
    return(
    <>
        <div className='grid grid-cols-4 gap-10'>
            {Items.filter((i)=>{
                return i.id < 5;
            })
            .map((item)=>{
               return(
                    <Card {...item} key={item.id}/>
               )
            })}
      
      {/* Items.filter(()=>{}).map(()=>{}) */}
        </div>
    </>
    )
}