"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function UserView({ params }) {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();

  useEffect(() => {
    const getUser = async () => {
      const res = await fetch(`/api/protected/users/${params.userId}`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      if (res.ok) {
        const user = await res.json();
        setResponse(user);
      }
    };
    getUser();
  }, [session, params]);

  if (!session || !response) {
    return <LoadingPage />;
  }

  return (
    <>
      <div className="bg-gray-900 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            User
          </h2>
        </div>

        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-bold text-white"
              >
                Email
              </label>
              <div className="mt-1">
                <h3
                  id="email"
                  name="email"
                  className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                >
                  {response.user.email}
                </h3>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-bold text-white"
                >
                  First Name
                </label>
                <div className="mt-1">
                  <h3
                    id="firstName"
                    name="firstName"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.user.firstName}
                  </h3>
                </div>
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-bold text-white"
                >
                  Last Name
                </label>
                <div className="mt-1">
                  <h3
                    id="lastName"
                    name="lastName"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.user.lastName}
                  </h3>
                </div>
              </div>
              <div>
                <label
                  htmlFor="roleId"
                  className="block text-sm font-bold text-white"
                >
                  Role Id
                </label>
                <div className="mt-1">
                  <h3
                    id="roleId"
                    name="roleId"
                    className="appearance-none block w-full px-3 py-2 bg-gray-800 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200"
                  >
                    {response.user.roleId}
                  </h3>
                </div>
              </div>
              <div className="flex flex-row ">
                <Link
                  href={`/superAdmin/users/main/`}
                  type="button"
                  className=" flex justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Back
                </Link>
                <Link
                  className=" flex grow justify-center py-2 px-4 mx-1 border border-gray-900 rounded-md shadow-sm text-sm font-medium text-white bg-none hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  href={`/superAdmin/users/edit/${params.userId}`}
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
