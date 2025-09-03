'use client'

import { useEffect, useState } from "react";

type Post={
    id:number;
    title:string;
    body:string;
}

export default  function ClientFetch() {
    const [posts,setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string|null>(null);

    useEffect(()=>{
        fetch('https://dummyjson.com/posts')
        .then((res)=>{
            if(!res.ok){
                throw new Error('failes to fetch the data of client');
            }
            return res.json();
        }
    )
    .then((data)=>{
        setPosts(data.posts.slice(0,5));
        setLoading(false);
    })
    .catch((err)=>{
        setError(err.message);
        setLoading(false);
    });
    },[]);

    if(loading) return <p>Loading.......</p>

    if(error) return <p>Error:{error}</p>

    return(
        <div>
            <h1>Client side post </h1>
            <ul>
                {posts.map((post)=>(
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    )
}