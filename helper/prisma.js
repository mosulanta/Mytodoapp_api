// import the PrismaClient constructor from the generated Prisma client

const { PrismaClient } = require('@prisma/client');

// instantiate PrismaClient
const prisma = new PrismaClient();

module.exports = prisma;

