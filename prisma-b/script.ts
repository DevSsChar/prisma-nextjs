import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient({ log: ["query"] });

async function main() {
    // const user = await prisma.user.create({ data: { name: "Dev" }});
    // await prisma.user.deleteMany();
    const user = await prisma.user.update({
        where : {
            email: "shahdev10a13@gmail.com"
        },
        data: {
            email: "23it116@charusat.edu.in"
        }
    });
    console.log(user);
}

main().catch((e) => [
    console.error(e)
]).finally(async () => {
    await prisma.$disconnect();
})