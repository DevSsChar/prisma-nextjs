import { createPost } from "@/actions/actions";
import prisma from "@/lib/db";
import Link from "next/link";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function posts() {
  const user = await prisma.user.findUnique({
    where: { 
      email: "john@gmail.com"
     }, include: {
      posts: true
     }
  });
  return (
    <div className="flex flex-col items-center mt-70 text-3xl">
      <h1>Posts({user?.posts.length})</h1>

      <ul className="mt-5 border-t border-b border-black/35 leading-8 py-5 flex flex-col items-center gap-2">
        {user?.posts.map((post: {
          [x: string]: any; id: Key | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; 
})=>{
          return (
            <Link href={`/posts/${post.slug}`} className="underline items-center" key={post.id}>
              <li>{post.title}</li>
            </Link>
          )
        })}
      </ul>
      {/* Create Post is a serve action rendered upon submission of form */}
      <form action={createPost} className="flex flex-col gap-6">
        <input type="text" name="text" id="txt" placeholder="Enter Title" className="bg-white border-2 border-black" />
        <textarea name="text-area" id="txtar" className="border-2 border-black" placeholder="Enter Content"></textarea>
        <button className="bg-blue-300 px-2 py-2 rounded-2xl border-2 border-black cursor-pointer">Submit</button>
      </form>
    </div>
  );
}