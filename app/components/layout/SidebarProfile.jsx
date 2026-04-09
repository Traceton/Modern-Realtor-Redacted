import { UserIcon } from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import React from "react";
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SidebarProfile({ isMobile }) {
  const session = useSession({ required: true });
  if (session.status === "loading" || !session) {
    return null;
  }
  if (isMobile == false) {
    return (
      <li className="-mx-6 mt-auto">
        <a
          href="/protected/myAccount"
          className="flex w-full items-center gap-x-4 px-6 py-3 text-sm font-semibold leading-6 text-white hover:bg-gray-800"
        >
          {/* Optional avatar image can go here if needed. */}
          <span className="sr-only">Your profile</span>
          <span aria-hidden="true">
            <div className="flex flow-row">
              {/* {session.data.user.firstName} {session.data.user.lastName} */}
              <UserIcon className="h-8 w-8 rounded-full text-white" />
              <div className="text-lg self-center px-2 mx-2 ">My Account</div>
            </div>
          </span>
        </a>
      </li>
    );
  } else if (isMobile == true) {
    return (
      <a href="/protected/myAccount">
        <span className="sr-only">Your profile</span>
        {/* Optional avatar image can go here if needed. */}
        <UserIcon className="h-8 w-8 rounded-full  text-white" />
      </a>
    );
  }
}
