import prisma from "@/lib/db";
import Link from "next/link";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function posts({ params }: string | any) {
    const { slug } = await params;
    const posts = await prisma.post.findUnique(
        {
            where: { slug }
        }
    );
    console.log(slug);
    return (
        <div className="flex flex-col items-center mt-70 text-3xl">
            <ul className="mt-5 border-t border-b border-black/35 leading-8 py-5">
                {
                    <ul className="px-10 flex flex-col items-center">
                        <li key={posts?.id} className="align-middle text-4xl font-bold">{posts?.title}</li>
                        <li key={posts?.id+"1"}>{posts?.content}</li>
                    </ul>
                }
            </ul>
        </div>
    );
}