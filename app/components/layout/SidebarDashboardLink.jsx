import React, { useEffect, useState } from "react";
import { HomeModernIcon, UsersIcon } from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SidebarDashboardLink({ isMobile }) {
  const session = useSession({ required: true });

  let dashboard = {
    icon: HomeModernIcon,
    // Need to update this to be based on what page we are on
    current: false,
  };

  let href = "#";
  let linkName = "Dashboard";
  let Icon = HomeModernIcon;

  if (session.status === "authenticated") {
    if (session.data.user.roleId == 1) {
      // Super Admin
      Icon = UsersIcon;
      linkName = "Users";
      href = "/superAdmin/users/main";
    } else if (session.data.user.roleId == 2) {
      // Regional Admin
      href = "/protected/regionalAdminDashboard";
    } else if (session.data.user.roleId == 3) {
      // Agent
      // href = "/protected/agent/sellers";
      return null;
    } else if (session.data.user.roleId == 4) {
      // seller
      Icon = UsersIcon;
      linkName = "Local Agents";
      href = "/protected/seller";
    } else if (session.data.user.roleId == 5) {
      // buyer
      Icon = UsersIcon;
      linkName = "Local Agents";
      href = "/protected/buyer";
    } else if (session.data.user.roleId == 6) {
      // buyer or seller
      Icon = UsersIcon;
      linkName = "Local Agents";
      href = "/protected/buyerAndSeller";
    }
  }

  if (isMobile == false) {
    return (
      <li key={dashboard.name}>
        <a
          href={href}
          className={classNames(
            dashboard.current
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:bg-gray-800 hover:text-white",
            "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
          )}
        >
          <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
          {linkName}
        </a>
      </li>
    );
  } else if (isMobile == true) {
    return (
      <li key={dashboard.name}>
        <a
          href={href}
          className={classNames(
            dashboard.current
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:bg-gray-800 hover:text-white",
            "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
          )}
        >
          <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
          {linkName}
        </a>
      </li>
    );
  }
}
