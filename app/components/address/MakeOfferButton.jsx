import Link from "next/link";
import React from "react";

export default function MakeOfferButton({ addressId }) {
  return (
    <Link
      href={`/protected/basicOffers/create/selling/createAsAgent/${addressId}`}
      className="relative block w-full rounded-xl border-2 border-dashed border-gray-600/50 p-8 text-center hover:border-gray-500/50 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="rounded-full bg-gray-700/50 p-4 group-hover:bg-gray-600/50 transition-colors duration-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-8 w-8 text-gray-400 group-hover:text-gray-300"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-gray-100">
            Make an Offer
          </h3>
          <p className="mt-1 text-sm text-gray-400 group-hover:text-gray-300">
            Start your offer on this property
          </p>
        </div>
      </div>
    </Link>
  );
}
