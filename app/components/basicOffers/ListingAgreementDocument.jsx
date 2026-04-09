import { PaperClipIcon } from "@heroicons/react/20/solid";
import React, { useState } from "react";

export default function ListingAgreementDocument({
  documentType,
  documentName,
  documentLink,
  text,
}) {
  const [notificationMessage, setNotificationMessage] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!documentType || !documentName || !text) {
    return null;
  }

  let signDocument = (e) => {
    e.preventDefault();
    if (documentLink) {
      setNotificationMessage(
        "You're leaving our site. Please carefully read over the agreement. Modern Realtor, Inc. is not responsible for any legal obligations you may enter into by signing this document."
      );
      setShowConfirmation(true);
    } else {
      setNotificationMessage(
        "We'll let the agent know you are ready to sign the agreement. They should contact you soon. Please carefully read over the agreement. The Modern Realtor is not responsible for any legal obligations you may enter into by signing this document."
      );
      setTimeout(() => setNotificationMessage(""), 5000);
    }
    //  This shuold message the agent and seller to confirm this is what they are doing and notify them etc.
    // This should call the api and change the basic offer status to accepted
  };

  const handleContinue = () => {
    setShowConfirmation(false);
    setNotificationMessage("");
    if (documentLink) {
      window.open(documentLink, "_blank");
    }
  };

  const handleCancel = () => {
    setShowConfirmation(false);
    setNotificationMessage("");
  };

  if (documentLink) {
    return (
      <div>
        {showConfirmation && notificationMessage && (
          <div className="mb-4 p-4 rounded-lg border backdrop-blur-sm bg-yellow-500/10 border-yellow-500/50">
            <p className="text-sm leading-relaxed text-yellow-400 mb-4">
              {notificationMessage}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleContinue}
                className="inline-flex items-center gap-x-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                I Understand, Continue
              </button>
            </div>
          </div>
        )}

        <div className="rounded-lg bg-gray-700/30 border border-gray-600/50 overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-x-3 flex-1 min-w-0">
              <PaperClipIcon
                className="h-5 w-5 flex-shrink-0 text-gray-400"
                aria-hidden="true"
              />
              <span className="truncate font-medium text-white">
                {documentName}
              </span>
            </div>
            <div className="ml-4 flex-shrink-0">
              <button
                onClick={signDocument}
                className="inline-flex items-center gap-x-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                {text}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div>
        {notificationMessage && (
          <div className="mb-4 p-4 rounded-lg border backdrop-blur-sm bg-yellow-500/10 border-yellow-500/50 text-yellow-400">
            <p className="text-sm leading-relaxed">{notificationMessage}</p>
          </div>
        )}

        <div className="rounded-lg bg-gray-700/30 border border-gray-600/50 overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-x-3 flex-1 min-w-0">
              <PaperClipIcon
                className="h-5 w-5 flex-shrink-0 text-gray-400"
                aria-hidden="true"
              />
              <span className="truncate font-medium text-white">
                {documentName}
              </span>
            </div>
            <div className="ml-4 flex-shrink-0">
              <button
                onClick={signDocument}
                className="inline-flex items-center gap-x-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                {text}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
