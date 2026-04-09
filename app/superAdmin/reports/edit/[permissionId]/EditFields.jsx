"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditFields({ session, params }) {
  const [response, setResponse] = useState();
  // router object from next
  const router = useRouter();

  const deletePermission = async () => {
    const res = await fetch(
      `/api/protected/permissions/${params.permissionId}`,
      {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "DELETE",
      }
    );

    router.push(`/superAdmin/permissions/main/`);
  };

  const updatePermission = async (event) => {
    event.preventDefault();

    const res = await fetch(
      `/api/protected/permissions/${params.permissionId}`,
      {
        body: JSON.stringify({
          resource: event.target.resource.value,
          type: event.target.type.value,
        }),
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "PATCH",
      }
    );

    router.push(`/superAdmin/permissions/view/${params.permissionId}`);
  };

  useEffect(() => {
    const getPermission = async () => {
      const res = await fetch(
        `/api/protected/permissions/${params.permissionId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );

      if (res.ok) {
        const permission = await res.json();
        setResponse(permission);
      }
    };
    getPermission();
  }, [session, params]);

  if (!session || !response) {
    return <LoadingPage />;
  }

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Edit Permission
          </h2>
        </div>
        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={updatePermission}>
              <div>
                <label
                  htmlFor="resource"
                  className="block text-sm font-medium text-white"
                >
                  resource
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.permission.resource}
                    id="resource"
                    name="resource"
                    type="resource"
                    autoComplete="resource"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="type"
                  className="block text-sm font-medium text-white"
                >
                  type
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.permission.type}
                    id="type"
                    name="type"
                    type="type"
                    autoComplete="type"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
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
                  onClick={deletePermission}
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
