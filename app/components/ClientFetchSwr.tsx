'use client'

import useSWR from "swr";

const fetcher = (url:string)=>fetch(url).then((res)=>res.json());

export default function ClientFetchSwr() {
    const {data, error,isLoading}= useSWR('https://dummyjson.com/posts', fetcher);
    if(isLoading){
        return <p>Loading....</p>
    }
    if(error) return <p>Error laoding posts</p>
    return(
        <div>
            <h1>Client side post (swr)</h1>
            <ul>
                {data.posts.slice(0,5).map((post:{id:number;title:string})=>(
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    )
}