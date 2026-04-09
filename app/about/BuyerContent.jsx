import React from "react";
import {
  CloudArrowUpIcon,
  CurrencyDollarIcon,
  GiftIcon,
  LockClosedIcon,
  ServerIcon,
  UserIcon,
} from "@heroicons/react/20/solid";
export default function BuyerContent() {
  return (
    <div>
      <p className="mt-6 text-xl leading-8 text-gray-300">
        Once you enter some details about the home you&apos;re looking for, we
        list that information on our platform and agents compete for a chance to
        help you buy a home. Each agent has the opportunity to submit an offer.
        You then review the offers and choose the one that best fits your needs.
      </p>
      <div className="mt-10 max-w-xl text-base leading-7 text-gray-300 lg:max-w-none">
        <ul role="list" className="mt-8 space-y-8 text-gray-400">
          <li className="flex gap-x-3">
            <GiftIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                Completely free.
              </strong>{" "}
              You never pay a dime. Nothing. Ever.
            </span>
          </li>
          <li className="flex gap-x-3">
            <UserIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                Your ideal agent.
              </strong>{" "}
              We create a competitive environment where agents compete for your
              business, giving you lower commissions while maintaining a high
              level of service.
            </span>
          </li>
          <li className="flex gap-x-3">
            <CurrencyDollarIcon
              aria-hidden="true"
              className="mt-1 h-5 w-5 flex-none text-indigo-600"
            />
            <span>
              <strong className="font-semibold text-white">
                More money in your pocket at closing.
              </strong>{" "}
              Even a small difference in commission can mean thousands of
              dollars saved.
            </span>
          </li>
        </ul>
        <p className="mt-8">
          We believe this is a great alternative to the traditional way of
          finding an agent. We put the power back in the hands of buyers while
          still connecting you with experts in the field.
        </p>
      </div>
    </div>
  );
}
