"use client";

import LoadingPage from "@/app/components/auth/LoadingPage";
import { useSession } from "next-auth/react";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import OfferActionButton from "@/app/components/basicOffers/OfferActionButton";
import { useEffect, useState, useTransition } from "react";
import { Disclosure, RadioGroup, Tab } from "@headlessui/react";
import Link from "next/link";
import Questions from "./Questions";
import BasicOffersOnAddress from "./BasicOffersOnAddress";
import Image from "next/image";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
// sellers and buyers/sellers see this page
export default function MyAddressComponent({ addressId }) {
  const session = useSession({ required: true });
  const [response, setResponse] = useState();
  const [basicOffers, setBasicOffers] = useState([]);
  const [imageUrl, setMainImageUrl] = useState();

  const [isPending, startTransition] = useTransition();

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
        const response = await res.json();
        // alert(JSON.stringify(response));
        setResponse(response);
        setMainImageUrl(response.address.frontImageUrl || null);
      }
    };
    getAddress();

    const getBasicOffer = async () => {
      const res = await fetch(
        `/api/protected/basicOffers/basicOfferByAddress/${addressId}`,
        {
          method: "GET",
          headers: {
            "User-Agent": "*",
            Accept: "application/json; charset=UTF-8",
          },
        }
      );
      if (res.ok) {
        const basicOffers = await res.json();

        let acceptedOffer = null;
        if (basicOffers !== null && basicOffers.length >= 1) {
          basicOffers.basicOffer.map((offer) => {
            if (offer.status === BASIC_OFFER_STATUSES.ACCEPTED) {
              acceptedOffer = offer;
            }
          });
        }

        if (acceptedOffer) {
          setBasicOffers([acceptedOffer]);
        } else {
          setBasicOffers(basicOffers.basicOffer);
        }
      }
    };

    getBasicOffer();
  }, [session, addressId]);

  if (!session || !response) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {response.address.street} {response.address.city.name},{" "}
            {response.address.state.name}
          </h1>
          <p className="mt-2 text-lg text-gray-300">
            Make sure the information below is up to date. Custom offers can
            take a few hours to start rolling in.
          </p>
          <Link
            target="_blank"
            href="/protected/getHelpInternal"
            className="mt-2 inline-block text-blue-400 hover:text-blue-300 font-medium"
          >
            Have a question? →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Property Image and Offers */}
          <div className="space-y-6">
            {/* Property Image */}
            {imageUrl && (
              <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
                <div className="relative w-full">
                  <Image
                    key={imageUrl}
                    src={imageUrl}
                    alt="Property Image"
                    width={600}
                    height={400}
                    className="w-full h-auto object-contain max-h-96"
                    style={{
                      aspectRatio: "auto",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Offers Section */}
            <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
              <div className="p-6">
                <BasicOffersOnAddress addressId={addressId} session={session} />
              </div>
            </div>
          </div>

          {/* Right Column - Property Details Form */}
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-6">
              <Questions
                mainImageUrl={imageUrl}
                setMainImageUrl={setMainImageUrl}
                address={response.address}
                session={session}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
