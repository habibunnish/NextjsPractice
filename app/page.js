import Image from "next/image";
import styles from "./page.module.css";
import ServerFetch from "./component/serverfetch";
import ClientFetchSwr from "./component/clientFetchSwr";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
      <title>AURAS - Your Online Shopping Store</title>
      <meta description="AURAS online Store" />
      <div className="w-full bg-banner-bg bg-center"> 
        <ServerFetch/>
        {/* <ClientFetchSwr/> */}
      </div>
      </main>
      
    </div>
  );
}
