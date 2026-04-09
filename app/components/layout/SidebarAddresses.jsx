import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { HomeModernIcon } from "@heroicons/react/24/outline";
import LoadingMessage from "../auth/LoadingMessage";
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
// everyone views this
export default function SidebarAddresses({ isMobile }) {
  const [isLoading, setIsLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);

  const session = useSession({ required: true });

  useEffect(() => {
    const getAddresses = async () => {
      const res = await fetch(
        `/api/protected/addresses/addressBySeller/${session.data.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const address = await res.json();
        setAddresses(address.address);
        setIsLoading(false);
      }
    };

    getAddresses();
  }, [session]);

  if (
    session.status === "loading" ||
    !session ||
    !addresses ||
    session.data.user.roleId == 3
  ) {
    return null;
  }
  // maybe we change this to show any addresses that we have made offers on? or do we use other tabs for that?
  if (addresses.length == 0) {
    return <LoadingMessage bgColor="bg-gray-950" />;
  }

  if (isMobile == false) {
    return (
      <li>
        <div className="text-xs font-semibold leading-6 text-gray-400">
          {addresses.length > 1 ? <p>Your addresses</p> : <p>Your address</p>}
        </div>
        <ul role="list" className="-mx-2 mt-2 space-y-1">
          {addresses.map((address) => (
            <li key={address.id}>
              <a
                href={`/protected/seller/myAddress/${address.id}`}
                className={classNames(
                  false
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white",
                  "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                )}
              >
                <HomeModernIcon
                  className="h-6 w-6 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{address.street}</span>
              </a>
            </li>
          ))}
        </ul>
      </li>
    );
  } else if (isMobile == true) {
    return (
      <li>
        <div className="text-xs font-semibold leading-6 text-gray-400">
          {addresses.length > 1 ? <p>Your addresses</p> : <p>Your address</p>}
        </div>
        <ul role="list" className="-mx-2 mt-2 space-y-1">
          {addresses.map((address) => (
            <li key={address.id}>
              <a
                href={`/protected/seller/myAddress/${address.id}`}
                className={classNames(
                  false
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white",
                  "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                )}
              >
                <HomeModernIcon
                  className="h-6 w-6 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{address.street}</span>
              </a>
            </li>
          ))}
        </ul>
      </li>
    );
  }
}
