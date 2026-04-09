"use client";

import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function MainList() {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();

  const getWaitlistContacts = async () => {
    const res = await fetch(`/api/unprotected/waitlistContacts/`, {
      method: "GET",
      headers: {
        "User-Agent": "*",
        Accept: "application/json; charset=UTF-8",
      },
    });
    if (res.ok) {
      const waitlistContactsArray = await res.json();
      setResponse(waitlistContactsArray);
    }
  };

  useEffect(() => {
    getWaitlistContacts();
  }, [session]);

  if (!session || !response) {
    return <LoadingPage />;
  }

  return (
    <>
      <div className="h-screen p-2 rounded-md bg-gray-900 font-light">
        <div className="">
          <div className="flex flex-row justify-between">
            <div className="flex flex-col justify-center">
              <h3 className=" m-4 p-4 text-4xl leading-6 font-light text-white">
                Waitlist Contacts
              </h3>
            </div>
          </div>
        </div>

        <div className="flex flex-col m-0">
          <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="py-2 b-none align-middle inline-block min-w-full sm:px-6 lg:px-8">
              <div className="shadow overflow-hidden border-b border-gray-800 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-800">
                  <thead className="bg-gray-800 min-w-full">
                    <tr>
                      <th
                        scope="col"
                        className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        Email
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        User Type
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">View</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-700 divide-y divide-gray-800">
                    {response.waitlistContacts.map((waitlistContact) => (
                      <tr key={waitlistContact.id}>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {waitlistContact.email}
                        </td>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {waitlistContact.userType}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
