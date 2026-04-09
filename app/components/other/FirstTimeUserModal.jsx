"use client";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

export default function FirstTimeUserModal({
  isOpen,
  onClose,
  userRole,
  userId,
  addressId = null,
}) {
  const router = useRouter();

  console.log(
    "FirstTimeUserModal rendered - isOpen:",
    isOpen,
    "userRole:",
    userRole,
    "userId:",
    userId,
    "addressId:",
    addressId
  );

  const handleCloseModal = () => {
    console.log(
      "handleCloseModal - userRole:",
      userRole,
      "addressId:",
      addressId
    );
    // Redirect sellers and buyerAndSellers to their address page
    if ((userRole === 4 || userRole === 6) && addressId) {
      const redirectUrl = `/protected/seller/myAddress/${addressId}`;
      console.log("Redirecting to:", redirectUrl);
      router.push(redirectUrl);
    }
    onClose();
  };

  const getModalContent = () => {
    if (userRole === 4) {
      // Seller
      return {
        title: "Welcome to Modern Realtor!",
        description: addressId
          ? "Click below to complete your address details so agents can make you offers."
          : "Start connecting with local real estate agents.",
        steps: [
          {
            number: "1",
            title: "Complete your address details",
            description:
              "Add property information to help agents understand your needs",
          },
          {
            number: "2",
            title: "Browse local agents",
            description:
              "Review agents in your area and compare their services and commission rates",
          },
          {
            number: "3",
            title: "Exchange offers and choose your agent",
            description:
              "Receive offers from agents or make an offer to your favorite—you're in control",
          },
          {
            number: "4",
            title: "Get ready to sell",
            description:
              "Accept an offer and begin exploring listings with your agent",
          },
        ],
      };
    } else if (userRole === 6) {
      // Buyer and Seller
      return {
        title: "Welcome to Modern Realtor!",
        description: addressId
          ? "Click below to complete your address details so agents can make you offers."
          : "Start connecting with local real estate agents for buying and selling.",
        steps: [
          {
            number: "1",
            title: "Complete your address details",
            description:
              "Add property information to help agents understand your needs",
          },
          {
            number: "2",
            title: "Browse local agents",
            description:
              "Review agents who can help with both buying and selling",
          },
          {
            number: "3",
            title: "Exchange offers and choose your agent",
            description:
              "Receive offers from agents or make an offer to your favorite—you're in control",
          },
          {
            number: "4",
            title: "Start your home search and selling journey",
            description:
              "Accept an offer and begin exploring listings with your agent while preparing to sell your property",
          },
        ],
      };
    } else if (userRole === 5) {
      // Buyer only
      return {
        title: "Welcome to Modern Realtor!",
        description:
          "Ready to find your dream home? Browse local agents and start connecting.",
        steps: [
          {
            number: "1",
            title: "Browse local agents",
            description: "Review agents in your area who can help you buy",
          },
          {
            number: "2",
            title: "Exchange offers and choose your agent",
            description:
              "Receive offers from agents or make an offer to your favorite—you're in control",
          },
          {
            number: "3",
            title: "Start your home search",
            description:
              "Accept an offer and begin exploring listings with your agent",
          },
        ],
      };
    }

    return {
      title: "Welcome!",
      description: "Welcome to Modern Realtor!",
      steps: [],
    };
  };

  const content = getModalContent();

  return (
    <Dialog open={isOpen} onClose={handleCloseModal} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 px-4 pb-4 pt-5 text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                <InformationCircleIcon
                  className="h-6 w-6 text-white"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-3 text-center sm:mt-5">
                <DialogTitle
                  as="h3"
                  className="text-base font-semibold leading-6 text-white"
                >
                  {content.title}
                </DialogTitle>
                <div className="mt-2">
                  <p className="text-sm text-slate-300">
                    {content.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 text-left">
                  {content.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/30">
                          <span className="text-xs font-medium text-blue-300">
                            {step.number}
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-slate-300">
                          <span className="font-medium text-white">
                            {step.title}
                          </span>{" "}
                          - {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 sm:mt-6">
              <button
                type="button"
                onClick={handleCloseModal}
                className="inline-flex w-full justify-center rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:from-blue-600 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-all duration-200"
              >
                {(userRole === 4 || userRole === 6) && addressId
                  ? "Complete Address Info"
                  : "Get Started"}
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
