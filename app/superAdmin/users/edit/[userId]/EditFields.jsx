"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditFields({ session, params }) {
  const [response, setResponse] = useState();
  // router object from next
  const router = useRouter();

  const deleteUser = async () => {
    const res = await fetch(`/api/protected/users/${params.userId}`, {
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    });

    router.push(`/superAdmin/users/main/`);
  };

  const updateUser = async (event) => {
    event.preventDefault();

    const res = await fetch(`/api/protected/users/${params.userId}`, {
      body: JSON.stringify({
        email: event.target.email.value,
        firstName: event.target.firstName.value,
        lastName: event.target.lastName.value,
        roleId: event.target.roleId.value,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "PATCH",
    });

    router.push(`/superAdmin/users/view/${params.userId}`);
  };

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
            Edit User
          </h2>
        </div>
        <div className=" mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={updateUser}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white"
                >
                  email
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.user.email}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-white"
                >
                  firstName
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.user.firstName}
                    id="firstName"
                    name="firstName"
                    type="firstName"
                    autoComplete="firstName"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-white"
                >
                  lastName
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.user.lastName}
                    id="lastName"
                    name="lastName"
                    type="lastName"
                    autoComplete="lastName"
                    required
                    className="appearance-none block w-full px-3 py-2 bg-gray-700 border-0 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="roleId"
                  className="block text-sm font-medium text-white"
                >
                  roleId
                </label>
                <div className="mt-1">
                  <input
                    defaultValue={response.user.roleId}
                    id="roleId"
                    name="roleId"
                    type="roleId"
                    autoComplete="roleId"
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
                  onClick={deleteUser}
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
