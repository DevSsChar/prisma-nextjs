import prisma from "@/lib/db";
import Link from "next/link";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function posts() {
  const posts = await prisma.post.findMany();
  return (
    <div className="flex flex-col items-center mt-70 text-3xl">
      <h1>Posts(0)</h1>

      <ul className="mt-5 border-t border-b border-black/35 leading-8 py-5">
        {posts.map((post: { id: Key | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; })=>{
          return (
            <li key={post.id}>{post.title}</li>
          )
        })}
      </ul>
    </div>
  );
}