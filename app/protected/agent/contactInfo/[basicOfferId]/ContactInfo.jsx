"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { BASIC_OFFER_STATUSES } from "@/app/enums/basicOfferStatusEnum";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ContactInfo({ basicOfferId }) {
  const session = useSession({ required: true });
  const [basicOffer, setBasicOffer] = useState(null);

  useEffect(() => {
    const getBasicOffer = async () => {
      const res = await fetch(`/api/protected/basicOffers/${basicOfferId}`, {
        method: "GET",
        headers: {
          "User-Agent": "*",
          Accept: "application/json; charset=UTF-8",
        },
      });
      if (res.ok) {
        const basicOfferObj = await res.json();
        setBasicOffer(basicOfferObj.basicOffer);
      }
    };
    getBasicOffer();
  }, [basicOfferId]);

  if (!session || !basicOffer) {
    return <LoadingPage />;
  }

  if (basicOffer.status != BASIC_OFFER_STATUSES.ACCEPTED) {
    return (
      <main className="relative isolate min-h-screen">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1545972154-9bb223aac798?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=3050&q=80&exp=8&con=-15&sat=-75"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
        />
        <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Contact Info
          </h1>
          <p className="mt-4 text-base text-white/70 sm:mt-6">
            Sorry, this offer has not been accepted.
          </p>
        </div>
      </main>
    );
  }

  if (basicOffer.buyOrSell === "Selling") {
    return (
      <main className="relative isolate min-h-screen">
        <img
          alt=""
          // src="https://images.unsplash.com/photo-1551298328-a2f5d9f0b010?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src={`/images/landingPageBackgroundPhoto.jpeg`}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
        />
        <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Contact Info
          </h1>
          <p className="mt-4 text-base text-white/70 sm:mt-6">
            You may now contact the seller directly.
            <Link
              target="_blank"
              href={`/protected/addressDetails/${basicOffer.address.id}`}
              className="font-bold text-white"
            >
              {" "}
              View Address Info <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
          <div className="flex flex-row ">
            <div className="self-center w-full">
              <div className="mt-10 flex justify-center">
                <p className="text-sm font-semibold leading-7 text-white">
                  {basicOffer.address.user.firstName}{" "}
                  {basicOffer.address.user.lastName}
                </p>
              </div>
              <div className="mt-10 flex justify-center">
                <a
                  href={`tel:${basicOffer.address.user.phoneNumber}`}
                  className="text-sm font-semibold leading-7 text-white"
                >
                  Call : {basicOffer.address.user.phoneNumber}
                </a>
              </div>
              <div className="mt-10 flex justify-center">
                <a
                  href={`mailto:${basicOffer.address.user.email}`}
                  className="text-sm font-semibold leading-7 text-white"
                >
                  Email : {basicOffer.address.user.email}
                </a>
              </div>
            </div>
          </div>
          {/* <div className="mt-10 flex justify-center">
          <a href="#" className="text-sm font-semibold leading-7 text-white">
            <span aria-hidden="true">&larr;</span> Back
          </a>
        </div> */}
        </div>
      </main>
    );
  }

  return (
    <main className="relative isolate min-h-screen">
      <img
        alt=""
        // src="https://images.unsplash.com/photo-1551298328-a2f5d9f0b010?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        src={`/images/landingPageBackgroundPhoto.jpeg`}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-top"
      />
      <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Contact Info
        </h1>
        <p className="mt-4 text-base text-white/70 sm:mt-6">
          You may now contact the buyer directly.
          <Link
            target="_blank"
            href={`/protected/agent/buyers/buyerInfo/${basicOffer.buyerInfo.id}`}
            className="font-bold text-white"
          >
            {" "}
            View Buyer Info <span aria-hidden="true">&rarr;</span>
          </Link>
        </p>
        <div className="flex flex-row ">
          <div className="self-center w-full">
            <div className="mt-10 flex justify-center">
              <p className="text-sm font-semibold leading-7 text-white">
                {basicOffer.buyerInfo.user.firstName}{" "}
                {basicOffer.buyerInfo.user.lastName}
              </p>
            </div>
            <div className="mt-10 flex justify-center">
              <a
                href={`tel:${basicOffer.buyerInfo.user.phoneNumber}`}
                className="text-sm font-semibold leading-7 text-white"
              >
                Call : {basicOffer.buyerInfo.user.phoneNumber}
              </a>
            </div>
            <div className="mt-10 flex justify-center">
              <a
                href={`mailto:${basicOffer.buyerInfo.user.email}`}
                className="text-sm font-semibold leading-7 text-white"
              >
                Email : {basicOffer.buyerInfo.user.email}
              </a>
            </div>
          </div>
        </div>
        {/* <div className="mt-10 flex justify-center">
          <a href="#" className="text-sm font-semibold leading-7 text-white">
            <span aria-hidden="true">&larr;</span> Back
          </a>
        </div> */}
      </div>
    </main>
  );
}
