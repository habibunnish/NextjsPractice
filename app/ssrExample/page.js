export default async function SSRPage() {
    const randomId=Math.floor(Math.random()*100)+1;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`,{
        cache:"no-store"
    });
    if(!res.ok){
        throw new Error('failed to fetch post')
    }
    const post = await res.json();
}