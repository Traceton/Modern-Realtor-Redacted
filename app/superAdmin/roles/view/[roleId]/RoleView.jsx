"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import ViewPill from "@/app/components/crud/view/ViewPill";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function RoleView({ params }) {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();

  useEffect(() => {
    // TODO: we need to get the permission for this role also
    const getRole = async () => {
      const res = await fetch(`/api/protected/roles/${params.roleId}`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      if (res.ok) {
        const role = await res.json();
        setResponse(role);
      }
    };
    getRole();
  }, [session, params]);

  if (!session || !response) {
    return <LoadingPage />;
  }

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Role
          </h2>
        </div>

        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-bold text-white"
              >
                Name
              </label>
              <div className="mt-1">
                <h3
                  id="name"
                  name="name"
                  className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                >
                  {response.role.name}
                </h3>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-bold text-white"
                >
                  Description
                </label>
                <div className="mt-1">
                  <h3
                    id="description"
                    name="description"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.role.description}
                  </h3>
                </div>
              </div>
              <div>
                <label
                  htmlFor="permissions"
                  className="block text-sm font-bold text-white"
                >
                  Permissions
                </label>
                <div className="mt-1">
                  <h3
                    id="permissions"
                    name="permissions"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.role.permissions.map((permissionObject) => {
                      return (
                        <ViewPill
                          key={permissionObject.permission.id}
                          content={`${permissionObject.permission.resource} : ${permissionObject.permission.type}`}
                          resourceViewUrl={`/superAdmin/permissions/view/${permissionObject.permission.id}`}
                        />
                      );
                    })}
                  </h3>
                </div>
              </div>
              <div className="flex flex-row ">
                <Link
                  href={`/superAdmin/roles/main/`}
                  type="button"
                  className=" flex justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Back
                </Link>
                <Link
                  className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  href={`/superAdmin/roles/edit/${params.roleId}`}
                >
                  Edit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
