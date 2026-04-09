import React, { useEffect, useState } from "react";
import CurrentSentOffers from "./CurrentSentOffers";
import ListingAgreementDocument from "@/app/protected/listingAgreement/acceptBasicOffer/[offerId]/ListingAgreementDocument";

export default function BasicOffers({ basicOffers, addressId, sellerId }) {
  const [offerSent, setOfferSent] = useState(false);
  const [sendOfferModalOpen, setSendOfferModalOpen] = useState(false);

  const sendOffer = async (event) => {
    event.preventDefault();

    // this should only be basic offers sent from the agent that is logged in
    const res = await fetch(`/api/protected/basicOffers`, {
      body: JSON.stringify({
        addressId: addressId,
        message: event.target.message.value,
        commissionOfferPercentage: event.target.commissionOfferPercentage.value,
        sellerId: sellerId,
        listingAgreementDocumentLink:
          event.target.listingAgreementDocumentLink.value,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    setSendOfferModalOpen(false);
    setOfferSent(true);
  };

  if (offerSent == true) {
    return (
      <div className="bg-gray-800 flex flex-col shadow sm:rounded-lg m-4 p-4">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-base font-semibold leading-6 text-white">
            Offer Sent
          </h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>Your offer has been sent to the homeowner.</p>
          </div>
          {basicOffers ? <CurrentSentOffers basicOffers={basicOffers} /> : null}
        </div>
      </div>
    );
  }

  if (sendOfferModalOpen == false) {
    return (
      <>
        {basicOffers ? <CurrentSentOffers basicOffers={basicOffers} /> : null}
        <button
          onClick={() => setSendOfferModalOpen(true)}
          className="p-3 my-3 inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
        >
          Write New Offer
        </button>
      </>
    );
  }

  return (
    <>
      {basicOffers ? <CurrentSentOffers basicOffers={basicOffers} /> : null}
      <div className="bg-gray-800 flex flex-col shadow sm:rounded-lg m-4 p-4">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-base font-semibold leading-6 text-white">
            Request Contact Info and/or make an offer
          </h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>
              Let them know why you are the best agent for them. A lower
              commission amount would help.
            </p>
          </div>
          <form
            onSubmit={sendOffer}
            className="mt-5 w-full sm:flex sm:items-center"
          >
            <div className="flex w-full flex-col">
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Message to homeowner
                </label>
                <div className="mt-2">
                  <textarea
                    rows={4}
                    name="message"
                    id="message"
                    className="block w-full rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    placeholder="Message to homeowner"
                  />
                </div>
              </div>
              <div className="w-full mt-3">
                <label
                  htmlFor="listingAgreementDocumentLink"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Link to virtual listing agreement
                </label>
                <input
                  type="link"
                  name="listingAgreementDocumentLink"
                  id="listingAgreementDocumentLink"
                  className="block w-full rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>

              <div className="flex flex-row mt-3">
                <div className="w-full mt-3">
                  <label
                    htmlFor="commissionOfferPercentage"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Commission Percent Offer
                  </label>
                  <input
                    type="number"
                    step=".01"
                    name="commissionOfferPercentage"
                    id="commissionOfferPercentage"
                    className="block w-full rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    placeholder="2.5"
                  />
                </div>
                <div className="flex flex-col">
                  <button
                    type="submit"
                    className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:ml-3 sm:mt-1 sm:w-auto"
                  >
                    Send
                  </button>
                  <button
                    onClick={() => setSendOfferModalOpen(false)}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:ml-3 sm:mt-1 sm:w-auto"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
