
import React from 'react'
type BlogPost={
    id:number;
    title:string;
};



export default async function page() {
const res = await fetch(`https://dummyjson.com/posts?-limit=5` ,{
    next:{revalidate:60}
});
if(!res.ok){
    throw new Error('failes to fetch posts');

}
const data = await res.json();
const posts:BlogPost[]= data.posts

  return (
    <div>
      <h1>static blog(ssg)</h1>
      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  )
}
