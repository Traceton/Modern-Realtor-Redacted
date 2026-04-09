"use client";
import React from "react";
import Link from "next/link";

import { useSession } from "next-auth/react";

export default function SignInButton({
  classNames,
  screenSize,
  setMobileMenuOpen,
}) {
  const { data: session } = useSession();

  if (screenSize === "desktop") {
    return (
      <div className="hidden lg:flex lg:flex-1 lg:justify-end">
        <Link
          href={session ? "/protected/myAccount" : "/api/auth/signin"}
          className={classNames}
        >
          {session ? "My Account" : "Sign In"}{" "}
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    );
  } else {
    return (
      <div className="py-6">
        <Link
          href={session ? "/protected/myAccount" : "/api/auth/signin"}
          className={classNames}
          onClick={() => setMobileMenuOpen(false)}
        >
          {session ? "My Account" : "Sign In"}
        </Link>
      </div>
    );
  }
}
