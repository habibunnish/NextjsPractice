"use client"

import useSWR from "swr";

const fetcher=(url)=>fetch(url).then((res)=>res.json());

export default function ClientFetchSwr() {
    
    const{data, error, isloading} = useSWR("https://dummyjson.com/posts", fetcher);
    if(isloading)
        return <p>....loading</p>
    if(error)
        return <p>error loading post</p>

    return(
        <div>
            <h1>client side post:(SWR)</h1>
            <ul>
                {data.posts.slice(0,5).map((post)=>{
                    <li key={post.id}>{post.title}</li>
                })}
            </ul>
        </div>
    )

}