import axios from "axios"
import { useEffect, useState } from "react"
import Nav from "./Nav";

export function Story(){

    const [data, setData] = useState([]);
    // const [page, setPage] = useState(10);
    useEffect(()=>{

        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then((res)=>{
            if(res.status == 200){
                console.log(res.data);
                setData(res.data);
                // setData(data = res.data);
            }
        })
        .catch((e)=>{console.log(e)})
        .finally()
    }, [])

    // setCount(1)
    // setCount(count + 1)
    // setCOunt((c)=>{c + 1})
    return(
        <>
        <Nav/>
        <div className="grid gap-5">
        {data.filter((item)=>{
            return item.id > 50;
        })
        .map((item)=>{
            return (           
            <div className="bg-Warm-Ivory rounded-lg p-10" key={item.id}>
               {item.id}. {item.title}
            </div>
            )
        })}

        </div>
        </>
    )
}
