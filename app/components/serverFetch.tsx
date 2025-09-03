export default async function ServerFetch() {
    try{
        const res = await fetch('https://dummyjson.com/posts');
        if(!res.ok){
            throw new Error('FAILED TO FETCH POST:${res.statusText');
        }
        const data = await res.json();
        return(
            <div>
                <h1>Posts</h1>
                <ul>{data.posts.slice(0,5).map((post:{id:number;title:string})=>(
                    <li key={post.id}>{post.title}</li>
                ))}</ul>
            </div>
        )
    }
    catch(error:unknown){
        let errorMessage='an unknown erroror occured';
        if(error instanceof Error){
            errorMessage= error.message;
        }
        return(
            <div>
                <p>Error loading posts:{errorMessage}</p>
            </div>
        )
    }
}