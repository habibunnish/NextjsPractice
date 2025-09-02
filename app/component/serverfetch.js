export default async function ServerFetch() {

    try{
        const res= await fetch("https://dummyjson.com/posts");
        if(!res.ok){
            throw new Error("failed to fetch post: ${res.statusText}")
        }
        const data = await res.json()
        return(
            <div>
                <h1>POSTS</h1>
                <ul>
                    {data.post.slice(0,5).map((post)=>{
                        <li key={post.id}>{post.title}</li>
                    })}
                </ul>
            </div>
        )
    }catch(error){
        let errorMessage="an unknown error occured"

        if(error){
            errorMessage=error.message
        }
        return(
            <div>
                <p>error loading post:{errorMessage}</p>
            </div>
        )
    }

}