import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingPage from "@/app/components/auth/LoadingPage";

export default function CreateBasicOffer({ session, buyerInfoId }) {
  const router = useRouter();
  const [buyerInfo, setBuyerInfo] = useState(null);

  const sendOffer = async (event) => {
    event.preventDefault();

    // this should only be basic offers sent from the agent that is logged in
    const res = await fetch(`/api/protected/basicOffers/create/buying`, {
      body: JSON.stringify({
        buyerInfoId: buyerInfoId,
        buyerId: buyerInfo.buyerId,
        agentId: session.data.user.id,
        message: event.target.message.value,
        commissionOfferPercentage: event.target.commissionOfferPercentage.value,
        commissionOfferFlatFee: event.target.commissionOfferFlatFee.value,
        buyerAgreementDocumentLink:
          event.target.buyerAgreementDocumentLink.value,
      }),

      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    if (res.ok) {
      alert("Offer sent");
      router.back();
    }
  };

  useEffect(() => {
    let getBuyerInfo = async () => {
      const res = await fetch(`/api/protected/buyerInfo/${buyerInfoId}`, {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      const data = await res.json();
      setBuyerInfo(data.buyerInfo);
    };
    getBuyerInfo();
  }, [buyerInfoId]);

  if (!buyerInfo) {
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
                buyer.
              </p>
            </div>

            <div className="backdrop-blur-sm bg-gray-800/50 rounded-xl border border-gray-600/50 p-6 space-y-6">
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white">
                  Message to Buyer *
                </label>
                <textarea
                  required
                  id="message"
                  name="message"
                  placeholder="Ex: I'm very familiar with the area you are looking to buy in and have helped many buyers find their dream home. I would love to help you find yours."
                  rows={4}
                  className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                />
                <p className="text-sm text-gray-400">
                  This is your best chance to make a good first impression.
                  Think of this as a cover letter for your offer.
                </p>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-white">
                  Buyer Agreement Document Link
                </label>
                <input
                  id="buyerAgreementDocumentLink"
                  name="buyerAgreementDocumentLink"
                  type="text"
                  className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <p className="text-sm text-gray-400">
                  Having a link ready for them to view the buyer&apos;s
                  agreement will increase the chances of them accepting your
                  offer quickly.
                </p>
              </div>

              <div className="border-t border-gray-600/30 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Commission Structure
                </h3>
                <p className="text-sm text-gray-300 mb-6">
                  Commission offer can be a percentage of the purchase price or
                  a flat fee.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-white">
                      Commission Percentage
                    </label>
                    <input
                      id="commissionOfferPercentage"
                      name="commissionOfferPercentage"
                      type="number"
                      step=".01"
                      className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <p className="text-sm text-gray-400">
                      This should match the commission percentage in your
                      buyer&apos;s agreement.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-white">
                      Commission Flat Fee Amount
                    </label>
                    <input
                      id="commissionOfferFlatFee"
                      name="commissionOfferFlatFee"
                      type="number"
                      className="w-full rounded-lg border border-gray-600/50 bg-gray-700/50 px-4 py-3 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <p className="text-sm text-gray-400">
                      This should match the flat fee amount in your buyer&apos;s
                      agreement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <button
                type="submit"
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                Send Offer
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
