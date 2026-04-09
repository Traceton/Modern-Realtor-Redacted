"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ViewDisplay({ params }) {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();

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
            Permission
          </h2>
        </div>

        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div>
              <label
                htmlFor="resource"
                className="block text-sm font-bold text-white"
              >
                Resource
              </label>
              <div className="mt-1">
                <h3
                  id="resource"
                  name="resource"
                  className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                >
                  {response.permission.resource}
                </h3>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="type"
                  className="block text-sm font-bold text-white"
                >
                  type
                </label>
                <div className="mt-1">
                  <h3
                    id="type"
                    name="type"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.permission.type}
                  </h3>
                </div>
              </div>
              <div className="flex flex-row ">
                <Link
                  href={`/superAdmin/permissions/main/`}
                  type="button"
                  className=" flex justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Back
                </Link>
                <Link
                  className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  href={`/superAdmin/permissions/edit/${params.permissionId}`}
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
