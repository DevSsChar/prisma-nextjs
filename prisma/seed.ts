import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const initialPosts={
    title: "First Post",
    slug: "first-post",
    content: "This is the content of the first post.",
    author:{
        connectOrCreate:{
            where:{
                email:"john@gmail.com"
            },
            create:{
                email:"john@gmail.com",
                hashedPassword:"securepassword"
            }
        }
    }
}

async function main() {
    console.log("Seeding database...");
    for(const post of initialPosts ? [initialPosts] : []) {
        const newPost= await prisma.post.create({
            data: post
        });
        console.log(`Created post with id: ${newPost.id}`);
    }
    console.log("Database seeded successfully.");
}

main().then(async()=>{
    await prisma.$disconnect();
}).catch(async(e)=>{
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});