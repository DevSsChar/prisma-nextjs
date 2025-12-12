"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData)
{
    await prisma.post.create({
        data: {
            title: formData.get("text") as string,
            content: formData.get("text-area") as string,
            slug: (formData.get("text") as string).toLowerCase().replace(/\s+/g, '-'),
            author: {
                connect: {
                    email: "john@gmail.com",
                }
            }
        }
    })

    revalidatePath('/posts');
}

export async function editPost(formData: FormData,id: String)
{
    await prisma.post.update({
        where: { id: id as string },
        data: {
            title: formData.get("text") as string,
            content: formData.get("text-area") as string,
            slug: (formData.get("text") as string).toLowerCase().replace(/\s+/g, '-')
        }
    })
}

export async function deletePost(id: String)
{
    await prisma.post.delete({
        where: { id: id as string }
    })
}