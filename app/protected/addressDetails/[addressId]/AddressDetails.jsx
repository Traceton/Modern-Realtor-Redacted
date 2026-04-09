"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Tab } from "@headlessui/react";
import PropertyInfo from "@/app/protected/addressDetails/[addressId]/PropertyInfo";
import MakeOfferButton from "@/app/components/address/MakeOfferButton";
import BasicOffersList from "../../basicOffers/BasicOffersList";
import Image from "next/image";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// only agents see this page
export default function AddressDetails({ addressId }) {
  const session = useSession({ required: true });

  const [basicOffers, setBasicOffers] = useState([]);
  const [response, setResponse] = useState();
  const [userContactInfoHidden, setUserContactInfoHidden] = useState(true);
  const [contactInfo, setContactInfo] = useState();

  useEffect(() => {
    const getAddress = async () => {
      const res = await fetch(
        `/api/protected/addresses/addressById/${addressId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const user = await res.json();
        setResponse(user);
      }
    };
    getAddress();
    // we need to check for basic offers here and send them through to the property info component
    let checkForBasicOffers = async () => {
      const res = await fetch(
        // obviously need to fix this and use the correct values
        `/api/protected/basicOffers/basicOfferByAgentAndAddress/${addressId}/${session.data.user.id}`,
        // `/api/protected/basicOffers/basicOfferByAgentAndAddress/1/1`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        // technically can be an array, though we don't ever want it to be.
        const basicOffersArray = await res.json();
        setBasicOffers(basicOffersArray.basicOffer);
      }
    };
    checkForBasicOffers();
  }, [session, addressId]);

  useEffect(() => {
    const checkIfAgentContactAllowed = async () => {
      if (
        response &&
        response.address.user.allowedAgentContacts.includes(
          session.data.user.id.toString()
        )
      ) {
        setUserContactInfoHidden(false);
      } else {
        console.log("contact not allowed");
      }
    };
    checkIfAgentContactAllowed();
  }, [response, session.data.user.id]);

  if (
    session.status != `authenticated` ||
    !response ||
    !response.address.user.id
  ) {
    return <LoadingPage />;
  }

  let address = response.address;

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Property Details
          </h1>
          <p className="mt-2 text-lg text-gray-300">
            {address.street}, {address.city.name}, {address.state.name}{" "}
            {address.zip}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Property Image & Offers */}
          <div className="space-y-8">
            {/* Property Image Card */}
            {address.frontImageUrl && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Property Photo
                  </h2>
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={address.frontImageUrl}
                      alt="Property Photo"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Offers Section */}
            <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Make an Offer
                  </h2>
                  <Link
                    target="_blank"
                    href="/protected/getHelpInternal"
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200"
                  >
                    Need help? →
                  </Link>
                </div>

                {basicOffers.length > 0 ? (
                  <div>
                    <p className="text-gray-300 mb-6">
                      Your active offers for this property. Missing some data?
                      Give the seller time to enter it before making your offer.
                    </p>
                    <BasicOffersList
                      setContactInfo={setContactInfo}
                      session={session}
                      basicOffers={basicOffers}
                    />
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-300 mb-6">
                      Ready to make an offer on this property? Click below to
                      get started.
                    </p>
                    <MakeOfferButton addressId={address.id} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Property Info */}
          <div className="space-y-8">
            <PropertyInfo
              contactInfo={contactInfo}
              basicOffers={basicOffers}
              address={address}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
