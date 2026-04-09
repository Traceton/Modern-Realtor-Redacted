"use client";

import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function MainList() {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();

  const getPermissions = async () => {
    const res = await fetch(`/api/protected/reports`, {
      method: "GET",
      headers: {
        "User-Agent": "*",
        Accept: "application/json; charset=UTF-8",
      },
    });
    if (res.ok) {
      const permissionsArray = await res.json();
      setResponse(permissionsArray);
    }
  };

  useEffect(() => {
    getPermissions();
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
              <h3 className=" m-1 p-1 text-4xl leading-6 font-light text-white">
                Reports
              </h3>
            </div>

            <div className="m-2 p-2 w-full">
              <div className="pt-2 flex justify-end">
                <Link
                  className="m-1 inline-flex justify-center py-2 px-4 border border-gray-700 shadow-sm text-xl font-light rounded-md text-white border-gray-500 hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  href="/superAdmin/permissions/create"
                >
                  +
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col m-0">
          <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="py-2 b-none align-middle inline-block min-w-full sm:px-6 lg:px-8">
              <div className="shadow overflow-hidden border-b border-gray-800 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-800">
                  <thead className="bg-gray-800">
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
                        Phone
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        Description
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        Source
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                      >
                        Dev Notes
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">View</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-700 divide-y divide-gray-800">
                    {response.reports.map((report) => (
                      <tr key={report.id}>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {report.email}
                        </td>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {report.phoneNumber}
                        </td>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {report.description}
                        </td>
                        <td className="px-2 py-4 whitespace-nowrap text-md text-gray-200">
                          {report.internal ? "Internal" : "External"}
                        </td>
                        <td className="px-2 py-4 text-md text-gray-200 text-pretty">
                          {report.notesFromDev ? report.notesFromDev : "None"}
                        </td>
                        <td className="px-2 py-4 whitespace-nowrap text-right font-light text-md flex justify-end">
                          <Link
                            className="m-1 inline-flex justify-center  px-2 border border-gray-900 shadow-sm  font-light rounded-md text-white border-gray-500 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            href={"/superAdmin/permissions/view/" + report.id}
                          >
                            View
                          </Link>
                          <Link
                            className="m-1 inline-flex justify-center  px-2 border border-gray-900 shadow-sm  font-light rounded-md text-white border-gray-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            href={"/superAdmin/permissions/edit/" + report.id}
                          >
                            Edit
                          </Link>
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
