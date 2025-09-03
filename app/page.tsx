import ClientFetch from "./components/clientFetch";
import ClientFetchSwr from "./components/ClientFetchSwr";
import Hello from "./components/hello";
import ServerFetch from "./components/serverFetch";
import TailwindButton from "./components/tailwindButton";

export default function Home() {
  return (
   <>
   <div className="felx flex-col items-center justify-center h-screen bg-gray-100">
   <h1 className="text-3xl font-bold text-blue-600 mb-4">welcome to tailwind css in nextjs</h1>
   {/* <Hello/> */}
   <h1>server fetch</h1>
   {/* <ServerFetch/> */}
   <br/>
   <h2 className="bg-black font-bold text-white">client fetch</h2>
   {/* <ClientFetch/> */}
   <h3 className="bg-black font-bold text-white">Client fetch using swr</h3>
   {/* <ClientFetchSwr/> */}
   <br/>
   <TailwindButton/>
   </div>
   </>
  );
}
