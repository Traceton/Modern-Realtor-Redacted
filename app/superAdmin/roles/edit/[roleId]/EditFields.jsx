"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PermissionsChecklist from "@/app/components/other/PermissionsChecklist";

export default function EditFields({ session, params }) {
  const [roleResponse, setRoleResponse] = useState();
  const [permissionsResponse, setPermissionsResponse] = useState();

  const [permissionsOnRole, setPermissionsOnRole] = useState();
  const [finalPermissions, setFinalPermissions] = useState([]);
  const router = useRouter();

  const deleteRole = async () => {
    const res = await fetch(`/api/protected/roles/${params.roleId}`, {
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    });

    router.push(`/superAdmin/roles/main/`);
  };

  const updateRole = async (event) => {
    event.preventDefault();

    const res = await fetch(`/api/protected/roles/${params.roleId}`, {
      body: JSON.stringify({
        name: event.target.name.value,
        description: event.target.description.value,
        permissions: finalPermissions,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "PATCH",
    });

    router.push(`/superAdmin/roles/view/${params.roleId}`);
  };

  useEffect(() => {
    const getRole = async () => {
      const res = await fetch(`/api/protected/roles/${params.roleId}`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });

      if (res.ok) {
        const permissionsArray = [];
        const roleObject = await res.json();

        await roleObject.role.permissions.map((permission) => {
          permissionsArray.push(permission.permission);
        });

        setRoleResponse(roleObject);
        setPermissionsOnRole(permissionsArray);
      }
    };
    const getPermissions = async () => {
      const res = await fetch(`/api/protected/permissions/`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      if (res.ok) {
        const permissionsArray = await res.json();
        setPermissionsResponse(permissionsArray.permissions);
      }
    };
    getRole();
    getPermissions();
  }, [params]);

  if (!roleResponse || !permissionsResponse || !session) {
    return <LoadingPage />;
  }

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Edit Role
          </h2>
        </div>
        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={updateRole}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-white"
                >
                  Name
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={roleResponse.role.name}
                    id="name"
                    name="name"
                    type="name"
                    autoComplete="name"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-white"
                >
                  Description
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={roleResponse.role.description}
                    id="description"
                    name="description"
                    type="description"
                    autoComplete="description"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="permissions"
                  className="block text-sm font-medium text-white"
                >
                  Permissions
                </label>
                <PermissionsChecklist
                  allAvailablePermissions={permissionsResponse}
                  selectedPermissions={permissionsOnRole}
                  setFinalPermissions={setFinalPermissions}
                  finalPermissions={finalPermissions}
                />
              </div>
              <div className="flex flex-row ">
                <button
                  onClick={() => router.back()}
                  type="button"
                  className=" flex justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Back
                </button>
                <button
                  onClick={deleteRole}
                  type="button"
                  className=" flex justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-red hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Delete
                </button>
                <button
                  type="submit"
                  className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
