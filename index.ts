import { PrismaClient } from "./generated/prisma/index.js";


const prisma = new PrismaClient();

async function main() {
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: 'Jargo Alam',
    //         email: 'jaargo@outlook.com'
    //     }
    // });
    // console.log(createUser);

    const getUsers = await prisma.user.findMany({
        where: {
            name: {
                contains: 'al',
                mode: 'insensitive'
            }
        },
        orderBy: {
            id: 'desc'
        }
    });
    console.log(getUsers);

    // const getUser = await prisma.user.findUnique({
    //     where : {
    //         id : 1
    //     }
    // })
    // console.log(getUser);

    // const updatedUser = await prisma.user.update({
    //     where: {
    //         id: 1
    //     },
    //     data: {
    //         profilePhoto: 'https://nothing.jpg'
    //     }
    // });
    // console.log(updatedUser);

    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // });
    // console.log(deleteUser);
};

main();