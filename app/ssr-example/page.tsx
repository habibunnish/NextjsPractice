import React from 'react'

type Post={
    id:number,
    title:string
}

export default async function SSRPage() {
    
    const randomId = Math.floor(Math.random()*100)+1;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`,{
        cache:'no-store'
    });
    if(!res.ok){
        throw new Error('failed to fetch post');

    }
    const post:Post= await res.json();


  return (
    <div>
      <h1>Server side rendered Post (SSR)</h1>
      <p><strong>Id:</strong>{post.id}</p>
       <p><strong>Title:</strong>{post.title}</p>
    </div>
  )
}
