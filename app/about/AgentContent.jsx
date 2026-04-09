import React from "react";
import {
  ArrowTrendingUpIcon,
  CloudArrowUpIcon,
  GiftIcon,
  LockClosedIcon,
  ServerIcon,
  StarIcon,
  UsersIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
export default function AgentContent() {
  return (
    <div>
      <p className="mt-6 text-xl leading-8 text-gray-300">
        Our users enter information about the home they want to sell or their
        home search criteria. You and other local agents on the platform then
        have the chance to submit an offer to the user. The user then reviews
        the offers and chooses the one that best fits their needs.
      </p>
      <div className="mt-10 max-w-xl text-base leading-7 text-gray-300 lg:max-w-none">
        <p>
          {" "}
          We&apos;re rapidly expanding throughout the United States! When you
          sign up, you&apos;ll be asked to select the city and state that you
          service. If you don&apos;t see a city listed within your range, please
          reach out to us and we&apos;ll make sure your area gets put on the
          map.{" "}
          <Link
            target="_blank"
            href="/unprotected/getHelp"
            className="font-bold text-white"
          >
            {" "}
            Let us know <span aria-hidden="true">&rarr;</span>
          </Link>
        </p>
        <ul role="list" className="mt-8 space-y-8 text-gray-400">
          <li className="flex gap-x-3">
            <GiftIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                One-to-One Consent Compliant
              </strong>{" "}
              Starting January 27, 2025, the FCC will require that all of your
              leads agree to receive your communications on a One-to-One basis.
              We&apos;ve got you covered.
            </span>
          </li>
          <li className="flex gap-x-3">
            <GiftIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                90% off your first month!
              </strong>{" "}
              We know starting something new can be scary, so we want to make it
              as easy as possible for you to try our platform.
            </span>
          </li>
          <li className="flex gap-x-3">
            <UsersIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                Compatibility.
              </strong>{" "}
              Both the agent and the client have an opportunity to learn about
              eachother before entering into a contract. We want to make sure
              both parties are happy.
            </span>
          </li>
          <li className="flex gap-x-3">
            <StarIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                Win offers with quality service.
              </strong>{" "}
              We encourage agents to offer competitive rates, but you don&apos;t
              always have to come in with the lowest commission offer in town.
              Our users are looking for value and quality service too.
            </span>
          </li>
          <li className="flex gap-x-3">
            <ArrowTrendingUpIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                Increased volume of business.
              </strong>{" "}
              Lower commissions don&apos;t always equal less money. Leverage
              your value proposition to secure a greater volume of clients.
            </span>
          </li>
        </ul>
        <p className="mt-8"></p>
      </div>
    </div>
  );
}
