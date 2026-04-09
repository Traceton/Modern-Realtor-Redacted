const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const permissions = require("./permissions");
async function main() {
  // ROLES SEEDS START

  // Roles
  // 1. Super Admin
  // 2. Regional Admin
  // 3. Agent
  // 4. seller
  // 5. buyer
  // 6. buyerAndSeller

  const super_admin = await prisma.role.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "Super Admin",
      description: "Absolute Power",
    },
  });

  const regional_admin = await prisma.role.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      name: "Regional Admin",
      description: "Still a lot of Power",
    },
  });

  const Agent = await prisma.role.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      name: "Agent",
      description: "Strong. But not too strong",
    },
  });
  const seller = await prisma.role.upsert({
    where: { id: 4 },
    update: {},
    create: {
      id: 4,
      name: "Seller",
      description: "Looking to sell their home",
    },
  });

  const buyer = await prisma.role.upsert({
    where: { id: 5 },
    update: {},
    create: {
      id: 5,
      name: "Buyer",
      description: "Looking to buy a home",
    },
  });

  const buyerAndSeller = await prisma.role.upsert({
    where: { id: 6 },
    update: {},
    create: {
      id: 6,
      name: "Buyer and Seller",
      description: "Looking to sell and buy a home",
    },
  });

  console.log({
    super_admin,
    regional_admin,
    Agent,
    seller,
    buyer,
    buyerAndSeller,
  });

  // ROLES SEEDS END
  // PERMISSIONS SEEDS START

  await prisma.permission.createMany({
    data: permissions.allPermissionsArray,
    skipDuplicates: true,
  });

  // PERMISSIONS SEEDS END
  // PERMISSIONS ON ROLES SEEDS START

  const permissionsOnRoles = await prisma.permissionsOnRoles.createMany({
    data: permissions.getPermissionsOnRolesBasedOnRoleIds([1, 2, 3, 4, 5, 6]),
    skipDuplicates: true,
  });

  // PERMISSION ON ROLES SEEDS END
  // USERS SEEDS START

  // const demoAgent = await prisma.user.create({
  //   data: {
  //     firstName: "Demo",
  //     lastName: "Agent",
  //     email: "demo.agent@example.com",
  //     phoneNumber: "5551234567",
  //     serviceCity: "Sample City, ST",
  //     defaultSellerCommission: "2.5",
  //     role: {
  //       connect: {
  //         id: 3,
  //       },
  //     },
  //   },
  // });

  // console.log(` Created demoAgent: ${demoAgent}`);

  // const demoBuyer = await prisma.user.create({
  //   data: {
  //     firstName: "Demo",
  //     lastName: "Buyer",
  //     email: "demo.buyer@example.com",
  //     phoneNumber: "5551234568",
  //     role: {
  //       connect: {
  //         id: 5,
  //       },
  //     },
  //   },
  // });

  // console.log(` Created demoBuyer: ${demoBuyer}`);

  // const demoSeller = await prisma.user.create({
  //   data: {
  //     firstName: "Demo",
  //     lastName: "Seller",
  //     email: "demo.seller@example.com",
  //     phoneNumber: "5551234569",
  //     role: {
  //       connect: {
  //         id: 4,
  //       },
  //     },
  //   },
  // });

  // console.log(` Created demoSeller: ${demoSeller}`);

  // const demoBuyerAndSeller = await prisma.user.create({
  //   data: {
  //     firstName: "Demo",
  //     lastName: "BuyerSeller",
  //     email: "demo.buyerseller@example.com",
  //     phoneNumber: "5551234570",

  //     role: {
  //       connect: {
  //         id: 6,
  //       },
  //     },
  //   },
  // });

  // console.log(` Created demoBuyerAndSeller: ${demoBuyerAndSeller}`);
  // USERS SEEDS END
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
