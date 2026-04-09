import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import Link from "next/link";
import React from "react";

export default function OfferActionButton({ status, offer }) {
  // status can be Created, Pending, Accepted, Expired
  //   Enums defined/exported in app/enums/basicOfferStatusEnum.js

  let link = `/protected/listingAgreement/acceptBasicOffer/${offer.id}`;

  switch (status) {
    case BASIC_OFFER_STATUSES.CREATED:
    case BASIC_OFFER_STATUSES.PENDING:
      return (
        <Link href={link} className="text-sm font-light leading-6 text-white">
          <button
            type="button"
            className="size-fit rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {/* This should take them to a document that they agree to have a working relationship with the realtor above,
                          And confirm that they will no longer be able to accept other offers for this address */}
            Accept Offer
            <span aria-hidden="true">&rarr;</span>
          </button>
        </Link>
      );
      break;
    case BASIC_OFFER_STATUSES.ACCEPTED:
      return (
        <Link
          href={`/protected/listingAgreement/acceptBasicOffer/${offer.id}`}
          className="text-sm font-light leading-6 text-white"
        >
          <button
            type="button"
            className="size-fit rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {/* This should take them to a document that they agree to have a working relationship with the realtor above,
                          And confirm that they will no longer be able to accept other offers for this address */}
            View Deal
            <span aria-hidden="true">&rarr;</span>
          </button>
        </Link>
      );
      break;
    case BASIC_OFFER_STATUSES.EXPIRED:
      return (
        <Link href={"#"} className="text-sm font-light leading-6 text-white">
          <button
            type="button"
            className="size-fit rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {/* This should take them to a document that they agree to have a working relationship with the realtor above,
                            And confirm that they will no longer be able to accept other offers for this address */}
            Request New Offer
            <span aria-hidden="true">&rarr;</span>
          </button>
        </Link>
      );
      break;

    default:
      return (
        <Link href="#" className="text-sm font-light leading-6 text-white">
          <button
            type="button"
            className="size-fit rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {/* This should take them to a document that they agree to have a working relationship with the realtor above,
                                And confirm that they will no longer be able to accept other offers for this address */}
            Error with offer status
            <span aria-hidden="true">&rarr;</span>
          </button>
        </Link>
      );
      break;
  }
}
