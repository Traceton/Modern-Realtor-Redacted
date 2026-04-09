import Link from "next/link";
import MakeOfferButton from "../../../components/address/MakeOfferButton";
import BasicOffersList from "@/app/protected/basicOffers/BasicOffersList";
import { CheckIcon } from "@heroicons/react/24/solid";

export default function PropertyInfo({ address, basicOffers, contactInfo }) {
  if (!address) return null;

  return (
    <div className="space-y-8">
      {/* Contact Information Card */}
      {contactInfo && (
        <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-6">
              Seller Contact Information
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <dt className="text-sm font-medium text-gray-300">
                  Seller&apos;s Name
                </dt>
                <dd className="text-sm text-white sm:col-span-2">
                  {contactInfo.contactFirstName} {contactInfo.contactLastName}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <dt className="text-sm font-medium text-gray-300">Email</dt>
                <dd className="text-sm text-white sm:col-span-2">
                  {contactInfo.contactEmail}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <dt className="text-sm font-medium text-gray-300">Phone</dt>
                <dd className="text-sm text-white sm:col-span-2">
                  {contactInfo.contactPhone}
                </dd>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Property Information Card */}
      <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">
            Property Information
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            Modern Realtor, Inc. cannot guarantee the accuracy of the
            information provided by the seller.
          </p>

          <div className="space-y-6">
            {/* Basic Details */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Basic Details
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">Address</dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.street}, {address.city.name}, {address.state.name}{" "}
                    {address.zip}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Property Type
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.propertyType}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Year Built
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.yearBuilt}
                  </dd>
                </div>
              </div>
            </div>

            {/* Property Features */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Property Features
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Square Feet
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.squareFeet}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Lot Size
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.lotSize} acres
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Bedrooms
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.bedrooms}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Bathrooms
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.bathrooms}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">HOA</dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.hoa}
                  </dd>
                </div>
              </div>
            </div>

            {/* Financial Details */}
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Financial Details
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Preferred Asking Price
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.preferredAskingPrice ? (
                      <>
                        <span className="text-lg font-bold text-green-400">
                          ${address.preferredAskingPrice.toLocaleString()}
                        </span>
                        <span className="text-gray-400 ml-2">USD</span>
                      </>
                    ) : (
                      <span className="text-gray-400">Not Specified</span>
                    )}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <dt className="text-sm font-medium text-gray-300">
                    Timeline
                  </dt>
                  <dd className="text-sm text-white sm:col-span-2">
                    {address.timeline}
                  </dd>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            {address.extraInfoForAgent && (
              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Additional Information
                </h3>
                <div className="bg-gray-700/50 rounded-lg p-4 border border-gray-600/50">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {address.extraInfoForAgent}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Services Card */}
      <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-6">
            Requested Additional Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className={`rounded-lg p-4 border ${
                address.virtualTour === true
                  ? "bg-green-500/20 border-green-500/50 text-green-400"
                  : "bg-gray-700/30 border-gray-600/50 text-gray-400"
              }`}
            >
              <div className="flex items-center space-x-2">
                {address.virtualTour === true ? (
                  <CheckIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-gray-500"></div>
                )}
                <span className="font-medium">Virtual Tour</span>
              </div>
              <p className="text-xs mt-1 opacity-75">
                Professional virtual property tour
              </p>
            </div>

            <div
              className={`rounded-lg p-4 border ${
                address.videoWalkthrough === true
                  ? "bg-green-500/20 border-green-500/50 text-green-400"
                  : "bg-gray-700/30 border-gray-600/50 text-gray-400"
              }`}
            >
              <div className="flex items-center space-x-2">
                {address.videoWalkthrough === true ? (
                  <CheckIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-gray-500"></div>
                )}
                <span className="font-medium">Video Walkthrough</span>
              </div>
              <p className="text-xs mt-1 opacity-75">
                Professional video walkthrough
              </p>
            </div>

            <div
              className={`rounded-lg p-4 border ${
                address.droneFootage === true
                  ? "bg-green-500/20 border-green-500/50 text-green-400"
                  : "bg-gray-700/30 border-gray-600/50 text-gray-400"
              }`}
            >
              <div className="flex items-center space-x-2">
                {address.droneFootage === true ? (
                  <CheckIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-gray-500"></div>
                )}
                <span className="font-medium">Drone Footage</span>
              </div>
              <p className="text-xs mt-1 opacity-75">
                Professional aerial photography
              </p>
            </div>

            <div
              className={`rounded-lg p-4 border ${
                address.professionalPhotos === true
                  ? "bg-green-500/20 border-green-500/50 text-green-400"
                  : "bg-gray-700/30 border-gray-600/50 text-gray-400"
              }`}
            >
              <div className="flex items-center space-x-2">
                {address.professionalPhotos === true ? (
                  <CheckIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-gray-500"></div>
                )}
                <span className="font-medium">Professional Photos</span>
              </div>
              <p className="text-xs mt-1 opacity-75">
                Professional property photography
              </p>
            </div>

            <div
              className={`rounded-lg p-4 border sm:col-span-2 ${
                address.staging === true
                  ? "bg-green-500/20 border-green-500/50 text-green-400"
                  : "bg-gray-700/30 border-gray-600/50 text-gray-400"
              }`}
            >
              <div className="flex items-center space-x-2">
                {address.staging === true ? (
                  <CheckIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-gray-500"></div>
                )}
                <span className="font-medium">Professional Staging</span>
              </div>
              <p className="text-xs mt-1 opacity-75">
                Professional home staging services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
