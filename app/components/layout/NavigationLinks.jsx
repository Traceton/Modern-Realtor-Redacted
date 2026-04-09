import {
  DocumentDuplicateIcon,
  HomeModernIcon,
  BanknotesIcon,
  CheckCircleIcon,
  PlusCircleIcon,
  NoSymbolIcon,
  FlagIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import React from "react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// this might not be the best way, maybe we'll have a function that returns a different array of navigation items based on the user role?
export default function NavigationLinks({ isMobile, session }) {
  if (session.status === "loading" || !session) {
    return null;
  }

  let links = [
    // {
    //   name: "Basic Offers",
    //   href: "#",
    //   icon: DocumentDuplicateIcon,
    //   current: false,
    //   allowedRoles: [1, 2, 4],
    // },
    {
      name: "Sellers",
      href: "/protected/agent/sellers",
      icon: HomeModernIcon,
      current: false,
      allowedRoles: [2, 3],
    },
    {
      name: "Buyers",
      href: "/protected/agent/buyers",
      icon: BanknotesIcon,
      current: false,
      allowedRoles: [2, 3],
    },
    {
      name: "Accepted Offers",
      href: "/protected/agent/acceptedOffers",
      icon: CheckCircleIcon,
      current: false,
      allowedRoles: [3],
    },
    {
      name: "Home Search Info",
      href: `/protected/buyerInfo/update/${session.data.user.id}`,
      icon: DocumentDuplicateIcon,
      current: false,
      allowedRoles: [5, 6],
    },
    {
      name: "Roles",
      href: "/superAdmin/roles/main",
      icon: EllipsisHorizontalIcon,
      current: false,
      allowedRoles: [1],
    },
    {
      name: "Permissions",
      href: "/superAdmin/permissions/main",
      icon: NoSymbolIcon,
      current: false,
      allowedRoles: [1],
    },

    {
      name: "Reports",
      href: "/superAdmin/reports/main",
      icon: FlagIcon,
      current: false,
      allowedRoles: [1],
    },
  ];

  let userRoleId = session.data.user.roleId;

  if (isMobile == false) {
    return (
      <ul className="space-y-1">
        {links.map((link) => {
          if (link.allowedRoles.includes(userRoleId)) {
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={classNames(
                    link.current
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white",
                    "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                  )}
                >
                  <link.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                  {link.name}
                </a>
              </li>
            );
          }
        })}
      </ul>
    );
  } else if (isMobile == true) {
    return (
      <ul className="space-y-1">
        {links.map((link) => {
          if (link.allowedRoles.includes(userRoleId)) {
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={classNames(
                    link.current
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white",
                    "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                  )}
                >
                  <link.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                  {link.name}
                </a>
              </li>
            );
          }
        })}
      </ul>
    );
  }
}
