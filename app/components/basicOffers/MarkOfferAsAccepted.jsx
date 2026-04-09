import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  PaperClipIcon,
} from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function MarkOfferAsAccepted({
  text,
  type,
  basicOffer,
  agentId,
}) {
  const router = useRouter();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!text || !type || !agentId) {
    return null;
  }

  const handleShowConfirmation = () => {
    setShowConfirmation(true);
  };

  const handleConfirmAccept = async () => {
    setIsSubmitting(true);
    setNotificationMessage("");

    if (basicOffer.address) {
      let markAcceptedResponse = await fetch(
        `/api/protected/basicOffers/markAccepted/selling`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            agentId: agentId,
            basicOfferId: basicOffer.id,
            addressId: basicOffer.address.id,
          }),
        }
      );
      if (markAcceptedResponse.ok) {
        router.push(`/protected/offerAccepted/${agentId}`);
      } else {
        setNotificationMessage("Error: There was an error. Please try again.");
        setIsSubmitting(false);
        setShowConfirmation(false);
        setTimeout(() => setNotificationMessage(""), 5000);
      }
    } else {
      let markAcceptedResponse = await fetch(
        `/api/protected/basicOffers/markAccepted/buying`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            agentId: agentId,
            basicOfferId: basicOffer.id,
            buyerInfoId: basicOffer.buyerInfo.id,
          }),
        }
      );
      if (markAcceptedResponse.ok) {
        router.push(`/protected/offerAccepted/${agentId}`);
      } else {
        setNotificationMessage("Error: There was an error. Please try again.");
        setIsSubmitting(false);
        setShowConfirmation(false);
        setTimeout(() => setNotificationMessage(""), 5000);
      }
    }
  };

  const handleCancel = () => {
    setShowConfirmation(false);
  };

  // if (basicOffer.status === BASIC_OFFER_STATUSES.ACCEPTED) {
  //   return null;
  // }

  return (
    <div>
      {notificationMessage && (
        <div className="mb-4 p-4 rounded-lg border backdrop-blur-sm bg-red-500/10 border-red-500/50 text-red-400">
          <p className="text-sm leading-relaxed">{notificationMessage}</p>
        </div>
      )}

      {showConfirmation && (
        <div className="mb-4 p-4 rounded-lg border backdrop-blur-sm bg-yellow-500/10 border-yellow-500/50">
          <div className="flex items-start gap-x-3 mb-4">
            <ExclamationCircleIcon className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-300 leading-relaxed">
              {basicOffer.address
                ? `Are you sure? This will share your contact info with this Realtor. Make sure you have signed the listing agreement document first.`
                : `Are you sure? This will share your contact info with this Realtor. Make sure you have signed the buyer's agreement document first.`}
            </p>
          </div>
          <div className="flex justify-end gap-3">
            <button
              onClick={handleCancel}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmAccept}
              disabled={isSubmitting}
              className="inline-flex items-center gap-x-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting && (
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              )}
              {isSubmitting ? "Processing..." : "Yes, Accept Offer"}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-lg bg-gray-700/30 border border-gray-600/50 overflow-hidden">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-x-3 flex-1 min-w-0">
            <ExclamationCircleIcon
              className="h-5 w-5 flex-shrink-0 text-yellow-400"
              aria-hidden="true"
            />
            <span className="text-sm text-white">
              {basicOffer.address
                ? `Do not mark as accepted until you have signed the listing agreement.`
                : `Do not mark as accepted until you have signed the buyers agreement.`}
            </span>
          </div>
          <div className="ml-4 flex-shrink-0">
            <button
              onClick={handleShowConfirmation}
              disabled={showConfirmation || isSubmitting}
              className="inline-flex items-center gap-x-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {text}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
