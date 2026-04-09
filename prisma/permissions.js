// These all are all assigned to the superAdmin role upon seeding
let allPermissionsArray = [
  { id: 1, resource: "superAdmin", type: "dashboard" },
  { id: 2, resource: "user", type: "create" },
  { id: 3, resource: "user", type: "main" },
  { id: 4, resource: "user", type: "read" },
  { id: 5, resource: "user", type: "write" },
  { id: 6, resource: "user", type: "delete" },
  { id: 7, resource: "ticket", type: "main" },
  { id: 8, resource: "ticket", type: "create" },
  { id: 9, resource: "ticket", type: "read" },
  { id: 10, resource: "ticket", type: "write" },
  { id: 11, resource: "ticket", type: "delete" },
  { id: 12, resource: "role", type: "main" },
  { id: 13, resource: "role", type: "create" },
  { id: 14, resource: "role", type: "read" },
  { id: 15, resource: "role", type: "write" },
  { id: 16, resource: "role", type: "delete" },
  { id: 17, resource: "permission", type: "main" },
  { id: 18, resource: "permission", type: "create" },
  { id: 19, resource: "permission", type: "read" },
  { id: 20, resource: "permission", type: "write" },
  { id: 21, resource: "permission", type: "delete" },
  { id: 22, resource: "waitlistContact", type: "main" },
  { id: 23, resource: "agent", type: "main" },
  { id: 24, resource: "agent", type: "read" },
  { id: 25, resource: "agentDashboard", type: "main" },
  { id: 26, resource: "basicOffer", type: "main" },
  { id: 27, resource: "basicOffer", type: "create" },
  { id: 28, resource: "basicOffer", type: "read" },
  { id: 29, resource: "basicOffer", type: "write" },
  { id: 30, resource: "basicOffer", type: "delete" },
  { id: 31, resource: "address", type: "read" },
  { id: 32, resource: "address", type: "write" },
  { id: 33, resource: "agentInfo", type: "read" },
  { id: 34, resource: "agentInfo", type: "write" },
  { id: 35, resource: "basicOffer", type: "create" },
  { id: 36, resource: "basicOffer", type: "read" },
  { id: 37, resource: "basicOffer", type: "write" },
  { id: 38, resource: "basicOffer", type: "main" },
  { id: 39, resource: "buyerInfo", type: "read" },
  { id: 40, resource: "buyerInfo", type: "write" },
  { id: 41, resource: "notificationSettings", type: "read" },
  { id: 42, resource: "notificationSettings", type: "write" },
  { id: 43, resource: "notificationSettings", type: "create" },
];

// Filter the permissions array into separate arrays for each role,
// Taking in the permissions Id to filter by
let permissionIdsForSuperAdmin = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 33, 26, 27, 28, 29, 39, 41, 42, 43,
];
let permissionIdsForRegionalAdmin = [
  2, 3, 4, 5, 6, 12, 13, 14, 15, 16, 33, 26, 27, 28, 29, 39, 41, 42, 43,
];
let permissionIdsForAgents = [
  3, 4, 5, 7, 8, 9, 10, 11, 23, 24, 25, 26, 27, 28, 29, 31, 33, 34, 26, 27, 28,
  29, 39, 41, 42, 43,
];
let permissionIdsForSeller = [
  4, 5, 7, 8, 9, 10, 11, 23, 24, 26, 27, 28, 31, 32, 33, 26, 27, 28, 29, 39, 41,
  42, 43,
];
let permissionIdsForBuyer = [
  4, 5, 7, 8, 9, 10, 11, 23, 24, 26, 27, 28, 33, 26, 27, 28, 29, 39, 40, 41, 42,
  43,
];
let permissionIdsForBuyerAndSeller = [
  4, 5, 7, 8, 9, 10, 11, 23, 24, 26, 27, 28, 31, 32, 33, 26, 27, 28, 29, 39, 40,
  41, 42, 43,
];

// Functions start

// Gets all permissions on roles for each role
let getPermissionsOnRolesBasedOnRoleIds = (roleIds) => {
  if (!roleIds) {
    throw new Error(
      "No Role Ids Provided in getPermissionsOnRolesBasedOnRoleIds in prisma/permissions.js"
    );
  }

  let finalPermissionOnRoles = [];

  roleIds.map((roleId) => {
    let permissionIds = [];
    switch (roleId) {
      case 1:
        permissionIds = permissionIdsForSuperAdmin;
        break;
      case 2:
        permissionIds = permissionIdsForRegionalAdmin;
        break;
      case 3:
        permissionIds = permissionIdsForAgents;
        break;
      case 4:
        permissionIds = permissionIdsForSeller;
        break;
      case 5:
        permissionIds = permissionIdsForBuyer;
        break;
      case 6:
        permissionIds = permissionIdsForBuyerAndSeller;
        break;
      default:
        throw new Error(
          "No Role Ids Provided in Switch statement in prisma/permissions.js"
        );
    }

    permissionIds.map((permissionId) => {
      let formatted = { permissionId: permissionId, roleId: roleId };
      finalPermissionOnRoles.push(formatted);
    });
  });

  return finalPermissionOnRoles;
};

//   Functions end

module.exports = { allPermissionsArray, getPermissionsOnRolesBasedOnRoleIds };
