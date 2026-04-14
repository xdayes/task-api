import prisma from '../config/db.js';

export async function findAll(completed) {
  return prisma.task.findMany({
    ...(completed === undefined
      ? {}
      : {
          where: {
            completed,
          },
        }),
  });
}

export async function create(data) {
  return prisma.task.create({
    data,
  });
}
