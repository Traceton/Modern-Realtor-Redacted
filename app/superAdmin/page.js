import Link from "next/link";
import React from "react";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import NotPermittedPage from "../components/auth/NotPermittedPage";

export default async function SuperAdmin() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.roleId != 1) {
    return <NotPermittedPage model={"super admin page"} action={"view"} />;
  }

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Super Admin
          </h2>
        </div>

        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div className="flex flex-col gap-3">
              <Link
                className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                href={`/superAdmin/users/main/`}
              >
                Users
              </Link>
              <Link
                className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                href={`/superAdmin/roles/main/`}
              >
                User Roles
              </Link>
              <Link
                className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                href={`/superAdmin/permissions/main/`}
              >
                Permissions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
