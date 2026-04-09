import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { ArrowLeftIcon, HomeIcon, UserIcon } from "@heroicons/react/24/outline";

export default function RequestBasicOffer({
  session,
  agentId,
  setRequestOffer,
}) {
  const router = useRouter();
  const [addresses, setAddresses] = useState([]);
  const [buyerInfo, setBuyerInfo] = useState(null);
  const [currentAddressOrBuyerInfoValue, setCurrentAddressOrBuyerInfoValue] =
    useState(null);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendOffer = async (event) => {
    event.preventDefault();

    // Set loading state immediately
    setIsSubmitting(true);
    setSubmitMessage("");

    // Small delay to ensure UI updates before fetch
    await new Promise((resolve) => setTimeout(resolve, 100));

    let fetchUrl = "";
    let body = {};
    if (currentAddressOrBuyerInfoValue.type === "address") {
      fetchUrl = `/api/protected/basicOffers/create/selling`;
      body = {
        agentId: agentId,
        sellerId: session.user.id,
        addressId: currentAddressOrBuyerInfoValue.value,
        message: event.target.message.value,
        commissionOfferPercentage: event.target.commissionOfferPercentage.value,
        createdBy: "seller",
      };
    } else {
      fetchUrl = `/api/protected/basicOffers/create/buying`;
      body = {
        agentId: agentId,
        buyerId: session.user.id,
        buyerInfoId: currentAddressOrBuyerInfoValue.value,
        message: event.target.message.value,
        commissionOfferPercentage:
          event.target.commissionOfferPercentage?.value || null,
        commissionOfferFlatFee:
          event.target.commissionOfferFlatFee?.value || null,
        createdBy: "buyer",
      };
    }

    // this should only be basic offers sent from the agent that is logged in
    const res = await fetch(fetchUrl, {
      body: JSON.stringify(body),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    if (res.ok) {
      setSubmitMessage("Offer sent successfully!");
      setTimeout(() => {
        router.refresh(); // Refresh the page data
        setRequestOffer(false);
      }, 2000);
    } else {
      setSubmitMessage(
        "Error: There was an error sending your offer. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const getAddresses = async () => {
      const res = await fetch(
        `/api/protected/addresses/addressBySeller/${session.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const address = await res.json();
        setAddresses(address.address);
      }
    };

    // start getting the buer info for the users thats signed in ->
    const getBuyerInfo = async () => {
      const res = await fetch(
        `/api/protected/buyerInfo/buyerInfoFromBuyer/${session.user.id}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const buyerInfoResponse = await res.json();
        setBuyerInfo(buyerInfoResponse.buyerInfo);
      }
    };

    getAddresses();
    getBuyerInfo();
  }, [session]);

  if (addresses?.length === 0 && !buyerInfo) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full stroke-gray-700 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="offer-pattern"
              width={200}
              height={200}
              x="100%"
              y={-1}
              patternUnits="userSpaceOnUse"
            >
              <path d="M130 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            strokeWidth={0}
            fill="url(#offer-pattern)"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Card */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Create an Offer
                </h1>
                <p className="mt-2 text-gray-300">
                  Be sure to double check all information before sending your
                  offer.
                </p>
              </div>
              <button
                onClick={() => setRequestOffer(false)}
                className="inline-flex items-center gap-x-2 rounded-lg bg-gray-700/50 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-600/50 hover:text-white transition-all duration-200"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                Back
              </button>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <form onSubmit={sendOffer} className="p-6">
            <div className="space-y-8">
              {/* Property Selection */}
              <div className="space-y-4">
                <div className="flex items-center gap-x-3">
                  <div className="rounded-lg bg-blue-500/20 p-2">
                    <HomeIcon className="h-5 w-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    What is this offer for?
                  </h3>
                </div>

                <div className="space-y-3">
                  <select
                    onChange={(e) => {
                      setCurrentAddressOrBuyerInfoValue({
                        type: e.target.selectedOptions[0].getAttribute("type"),
                        value: e.target.value,
                      });
                    }}
                    required
                    id="addressOrBuyerInfo"
                    name="addressOrBuyerInfo"
                    className="block w-full rounded-lg border-0 bg-gray-700/50 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm backdrop-blur-sm [&_*]:text-black"
                  >
                    <option disabled selected>
                      - Select one -
                    </option>
                    {buyerInfo ? (
                      <option
                        key={buyerInfo.id}
                        value={buyerInfo.id}
                        type="BuyerInfo"
                      >
                        Buyer&apos;s agent for {buyerInfo.destinationCity.name},{" "}
                        {buyerInfo.destinationState.name}
                      </option>
                    ) : null}
                    {addresses?.map((address) => {
                      return (
                        <option
                          key={address.id}
                          value={address.id}
                          type="address"
                        >
                          Listing agent for {address.street}{" "}
                          {address.cityAsWrittenByUser}
                        </option>
                      );
                    })}
                  </select>
                  <p className="text-sm text-gray-400">
                    Separate offers are required for each address.
                  </p>
                </div>
              </div>

              {/* Message Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-x-3">
                  <div className="rounded-lg bg-green-500/20 p-2">
                    <UserIcon className="h-5 w-5 text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Message to realtor
                  </h3>
                </div>

                <div className="space-y-3">
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Ex: I've viewed your profile and feel like we would be a great fit. Would you consider a 2.5% commission?"
                    rows={4}
                    className="block w-full rounded-lg border-0 bg-gray-700/50 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm placeholder-gray-400 backdrop-blur-sm"
                  />
                  <p className="text-sm text-gray-400">
                    This is your best chance to make a good first impression.
                    Think of this as a cover letter for your offer.
                  </p>
                </div>
              </div>

              {/* Commission Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-x-3">
                  <div className="rounded-lg bg-yellow-500/20 p-2">
                    <svg
                      className="h-5 w-5 text-yellow-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.467-.22-2.121-.659C8.757 10.462 8.757 9.038 9.879 8.159c1.171-.879 3.07-.879 4.242 0L15 9"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Commission Details
                  </h3>
                </div>

                {currentAddressOrBuyerInfoValue?.type === "BuyerInfo" && (
                  <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
                    <p className="text-sm text-blue-300 font-medium">
                      💡 Commission offer can be a flat fee OR a percentage of
                      the purchase price.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Percentage Commission */}
                  <div className="space-y-3">
                    <label
                      htmlFor="commissionOfferPercentage"
                      className="block text-sm font-medium text-gray-300"
                    >
                      Percentage Commission
                    </label>
                    <div className="relative">
                      <input
                        id="commissionOfferPercentage"
                        name="commissionOfferPercentage"
                        type="number"
                        step=".01"
                        placeholder="2.5"
                        className="block w-full rounded-lg border-0 bg-gray-700/50 py-3 px-4 pr-8 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm placeholder-gray-400 backdrop-blur-sm"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <span className="text-gray-400 text-sm">%</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">
                      Leave empty if you&apos;d like the agent to make you an
                      offer.
                    </p>
                  </div>

                  {/* Flat Fee (only for buyer info) */}
                  {currentAddressOrBuyerInfoValue?.type === "BuyerInfo" && (
                    <div className="space-y-3">
                      <label
                        htmlFor="commissionOfferFlatFee"
                        className="block text-sm font-medium text-gray-300"
                      >
                        Flat Fee Amount
                      </label>
                      <div className="relative">
                        <input
                          id="commissionOfferFlatFee"
                          name="commissionOfferFlatFee"
                          type="number"
                          placeholder="5000"
                          className="block w-full rounded-lg border-0 bg-gray-700/50 py-3 px-4 pl-8 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm placeholder-gray-400 backdrop-blur-sm"
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-gray-400 text-sm">$</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400">
                        Offer a flat fee instead of percentage-based commission.
                      </p>
                    </div>
                  )}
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

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-6 border-t border-gray-600/50">
                <button
                  type="button"
                  onClick={() => setRequestOffer(false)}
                  className="px-6 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-x-2 px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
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
                  ) : (
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                      />
                    </svg>
                  )}
                  {isSubmitting ? "Sending..." : "Send Offer"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
