import React, { useEffect, useState } from "react";
import LoadingPage from "../auth/LoadingPage";
import { useRouter } from "next/navigation";

// only agents see this page
export default function CreateBasicOffer({ session, addressId }) {
  const router = useRouter();
  const [address, setAddress] = useState(null);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendOffer = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    // this should only be basic offers sent from the agent that is logged in
    const res = await fetch(`/api/protected/basicOffers/create/selling`, {
      body: JSON.stringify({
        addressId: addressId,
        createdBy: "agent",
        agentId: session.data.user.id,
        message: event.target.message.value,
        commissionOfferPercentage: event.target.commissionOfferPercentage.value,
        sellerId: address.user.id,
        listingAgreementDocumentLink:
          event.target.listingAgreementDocumentLink.value,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    if (res.ok) {
      setSubmitMessage("Offer sent successfully!");
      setTimeout(() => router.back(), 2000);
    } else {
      setSubmitMessage("Error: Failed to send offer. Please try again.");
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    let getAddress = async () => {
      const res = await fetch(
        `/api/protected/addresses/addressById/${addressId}`,
        {
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "GET",
        }
      );
      const data = await res.json();
      setAddress(data.address);
    };
    getAddress();
  }, [addressId]);

  if (!address) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={sendOffer}>
          <div className="backdrop-blur-sm bg-gray-800/50 rounded-xl border border-gray-600/50 p-8 space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Make an Offer</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Be sure to double check all information before sending your
                offer. We have a review process in place to ensure that all
                offers are legitimate and not changed after being presented to a
                seller.
              </p>
            </div>

            <div className="backdrop-blur-sm bg-gray-800/50 rounded-xl border border-gray-600/50 p-6 space-y-6">
              <div className="border-b border-gray-600/30 pb-4">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Property Details
                </h3>
                <p className="text-gray-300">
                  {address.street}, {address.city.name}, {address.state.name}{" "}
                  {address.zip}
                </p>
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white">
                  Listing Agreement Document Link
                </label>
                <input
                  id="listingAgreementDocumentLink"
                  name="listingAgreementDocumentLink"
                  type="text"
                  className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <p className="text-sm text-gray-400">
                  Having a link ready for sellers to view the listing agreement
                  will increase the chances of them accepting your offer
                  quickly.
                </p>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white">
                  Commission Percentage
                </label>
                <input
                  id="commissionOfferPercentage"
                  name="commissionOfferPercentage"
                  type="number"
                  step=".01"
                  className="w-full md:w-1/2 rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <p className="text-sm text-gray-400">
                  This should match the commission percentage in your listing
                  agreement.
                </p>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white">
                  Message to Seller
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Ex: Your house is beautiful and i've sold a lot of similar homes in the area. I'm confident I can sell your home quickly and for top dollar. Would you consider a 2.6% commission?"
                  rows={4}
                  className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                />
                <p className="text-sm text-gray-400">
                  This is your best chance to make a good first impression.
                  Think of this as a cover letter for your offer.
                </p>
              </div>
            </div>

            {submitMessage && (
              <div
                className={`p-4 rounded-lg border backdrop-blur-sm ${
                  submitMessage.startsWith("Error")
                    ? "bg-red-500/10 border-red-500/50 text-red-400"
                    : "bg-green-500/10 border-green-500/50 text-green-400"
                }`}
              >
                {submitMessage}
              </div>
            )}

            <div className="flex justify-end pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting && (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                {isSubmitting ? "Sending..." : "Send Offer"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
