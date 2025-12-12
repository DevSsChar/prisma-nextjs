import Image from "next/image";
import Link from "next/link";

export default function Home() {
  
  return (
    <div className="flex flex-col items-center mt-70 text-3xl">
      <h1>Welcome to my Blog</h1>

      <Link className='underline' href={'/posts'}>
          View posts
      </Link>
    </div>
  );
}
