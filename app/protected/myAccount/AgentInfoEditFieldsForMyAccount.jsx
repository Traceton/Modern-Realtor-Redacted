"use client";
import Link from "next/link";
import NotificationModal from "@/app/components/other/NotificationModal";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AgentInfoEditFieldsForMyAccount({
  session,
  agentInfo,
  defaultCity,
  defaultState,
}) {
  const [currentState, setCurrentState] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const router = useRouter();

  const showNotification = (type, title, message) => {
    setNotification({ isOpen: true, type, title, message });
  };

  const closeNotification = () => {
    setNotification({ ...notification, isOpen: false });
  };

  const submitAgentInfo = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      // wrong url, need update url
      const res = await fetch(
        `/api/protected/agentInfo/agentInfoByAgentId/${session.data.user.id}`,
        {
          body: JSON.stringify({
            userId: session.data.user.id,
            serviceCityId: currentCity,
            defaultSellerCommission: event.target.defaultSellerCommission.value,
            minimumListingAgentCommission:
              event.target.minimumListingAgentCommission.value,
            defaultBuyerCommission: event.target.defaultBuyerCommission.value,
            websiteUrl: event.target.websiteUrl.value,
            licenseNumber: event.target.licenseNumber.value,
            brokerageName: event.target.brokerageName.value,
            bio: event.target.bio.value,
            facebookUrl: event.target.facebookUrl.value,
            instagramUrl: event.target.instagramUrl.value,
            linkedinUrl: event.target.linkedinUrl.value,
            twitterUrl: event.target.twitterUrl.value,
            youtubeUrl: event.target.youtubeUrl.value,
            tiktokUrl: event.target.tiktokUrl.value,
            defaultBuyerCommissionFlatFee:
              event.target.defaultBuyerCommissionFlatFee.value,
          }),
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "PATCH",
        }
      );

      let response = await res.json();
      if (response.error) {
        console.log(response.error);
        showNotification(
          "error",
          "Update Failed",
          "There was a problem updating your agent information. Please check your details and try again."
        );
      } else {
        showNotification(
          "success",
          "Profile Updated",
          "Your agent information has been updated successfully."
        );
      }
    } catch (error) {
      showNotification(
        "error",
        "Update Failed",
        "An unexpected error occurred while updating your agent information."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let getStates = async () => {
      const res = await fetch(`/api/unprotected/states`, {
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      let stateResponse = await res.json();
      if (stateResponse.error) {
        console.log(stateResponse.error);
        // alert("There was an problem getting the states");
      } else {
        setStates(stateResponse.states);
      }
    };
    getStates();
    setCurrentState(defaultState.id);
    setCurrentCity(defaultCity.id);
  }, [defaultState.id, defaultCity.id]);

  useEffect(() => {
    if (!currentState) {
      return;
    }
    let getCities = async () => {
      const res = await fetch(
        `/api/unprotected/cities/citiesByState/${currentState}`,
        {
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "GET",
        }
      );

      let cityResponse = await res.json();
      if (cityResponse.error) {
        console.log(cityResponse.error);
        // alert("There was an problem getting the cities");
      } else {
        setCities(cityResponse.cities);
      }
    };
    getCities();
  }, [currentState]);

  if (!states || !cities || agentInfo == null) {
    showNotification(
      "error",
      "Loading Error",
      "There was a problem loading the required data."
    );
  }

  return (
    <div className="border-b border-white/10 pb-12">
      <h2 className="text-base font-semibold leading-7 text-white">
        Agent Information
      </h2>
      <p className="mt-1 text-sm leading-6 text-gray-400">
        This information will be displayed on your profile, used to match you
        with clients, or verify your license.
      </p>
      <form onSubmit={submitAgentInfo} className="">
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
          <div className="sm:col-span-2">
            <label
              htmlFor="serviceState"
              className="block text-sm font-medium leading-6 text-white"
            >
              What state are you serving?
            </label>

            <div className="mt-2">
              <select
                onChange={(e) => {
                  setCurrentState(e.target.value);
                }}
                required
                id="serviceState"
                name="serviceState"
                className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              >
                <option selected key={defaultState.id} value={defaultState.id}>
                  {defaultState.name}
                </option>
                {states.map((state) => {
                  if (state.live === true && state.id !== defaultState.id) {
                    return (
                      <option key={state.id} value={state.id}>
                        {state.name}
                      </option>
                    );
                  }
                })}
              </select>
            </div>
          </div>
          {cities.length > 0 ? (
            <div className="sm:col-span-2">
              <label
                htmlFor="serviceCityId"
                className="block text-sm font-medium leading-6 text-white"
              >
                What city is closest to where you service?
              </label>

              <div className="mt-2">
                <select
                  onChange={(e) => {
                    setCurrentCity(e.target.value);
                  }}
                  required
                  disabled
                  id="serviceCityId"
                  name="serviceCityId"
                  className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                >
                  <option selected key={defaultCity.id} value={defaultCity.id}>
                    {defaultCity.name} (Contact support to change)
                  </option>
                  {cities.map((city) => {
                    if (city.live === true && city.id !== defaultCity.id) {
                      return (
                        <option key={city.id} value={city.id}>
                          {city.name}
                        </option>
                      );
                    }
                  })}
                </select>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  This is how we group you with potential clients. Don&apos;t
                  see your city or anywhere close to you?{" "}
                  <Link
                    className="mt-6 text-md leading- font-bold text-white"
                    href={`/protected/getHelpInternal`}
                  >
                    <Link
                      href={`/protected/getHelpInternal`}
                      className="font-bold text-white"
                    >
                      {" "}
                      Let us know <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="sm:col-span-2">
              <label
                htmlFor="serviceCityId"
                className="block text-sm font-medium leading-6 text-white"
              >
                What city is closest to where you service?
              </label>

              <div className="mt-2">
                <select
                  required
                  disabled
                  id="serviceCityId"
                  name="serviceCityId"
                  className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                >
                  <option selected key={defaultCity.id} value={defaultCity.id}>
                    {defaultCity.name} (Contact support to change)
                  </option>
                </select>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  This is how we group you with potential clients. Don&apos;t
                  see your city or anywhere close to you?{" "}
                  <Link
                    className="mt-6 text-md leading- font-bold text-white"
                    href={`/protected/getHelpInternal`}
                  >
                    Let us know.
                  </Link>
                </p>
              </div>
            </div>
          )}

          <div className="sm:col-span-2">
            <label
              htmlFor="defaultSellerCommission"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Default listing agent commission
            </label>
            <div className="mt-2.5">
              <input
                required
                defaultValue={agentInfo.defaultSellerCommission}
                type="number"
                step=".1"
                name="defaultSellerCommission"
                id="defaultSellerCommission"
                autoComplete="defaultSellerCommission"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Not an agreement. Your potential clients will see this when they
                view your profile.(Negotiating a higher commission would be
                difficult.)
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="minimumListingAgentCommission"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Minimum listing agent commission (Hidden from clients)
            </label>
            <div className="mt-2.5">
              <input
                required
                defaultValue={agentInfo.minimumListingAgentCommission}
                type="number"
                step=".1"
                name="minimumListingAgentCommission"
                id="minimumListingAgentCommission"
                autoComplete="minimumListingAgentCommission"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Some brokerages have a minimum commission they will let you
                accept. Please check with your brokerage and enter that amount
                here. CLIENTS WILL NOT SEE THIS.{" "}
              </p>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="defaultBuyerCommission"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Default buyer&apos;s agent commission
            </label>
            <div className="mt-2.5">
              <input
                required
                defaultValue={agentInfo.defaultBuyerCommission}
                type="number"
                step=".1"
                name="defaultBuyerCommission"
                id="defaultBuyerCommission"
                autoComplete="defaultBuyerCommission"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Not an agreement. Your potential clients will see this when they
                view your profile.(Negotiating a higher commission would be
                difficult.)
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="defaultBuyerCommissionFlatFee"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Default buyer&apos;s agent flat fee commission
            </label>
            <div className="mt-2.5">
              <input
                required
                defaultValue={agentInfo.defaultBuyerCommissionFlatFee}
                type="number"
                step=".1"
                name="defaultBuyerCommissionFlatFee"
                id="defaultBuyerCommissionFlatFee"
                autoComplete="defaultBuyerCommissionFlatFee"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Not an agreement. Your potential clients will see this when they
                view your profile.(Negotiating a higher commission would be
                difficult.)
              </p>
            </div>
          </div>

          {/* <div className="sm:col-span-2">
            <label
              htmlFor="licenseUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              License URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.licenseUrl}
                type="text"
                name="licenseUrl"
                id="licenseUrl"
                autoComplete="licenseUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Plese provide a link to your license from{" "}
                <Link
                  target="_blank"
                  className="mt-3 text-sm leading-6 text-gray-300"
                  href={`/unprotected/licenseSearch`}
                >
                  one of these sites for faster verification.
                </Link>
              </p>
            </div>
          </div> */}

          <div className="sm:col-span-2">
            <label
              htmlFor="licenseNumber"
              className="block text-sm font-semibold leading-6 text-white"
            >
              License number
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.licenseNumber}
                type="number"
                step="1"
                name="licenseNumber"
                id="licenseNumber"
                autoComplete="licenseNumber"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="brokerageName"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Brokerage name
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.brokerageName}
                type="text"
                name="brokerageName"
                id="brokerageName"
                autoComplete="brokerageName"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          <div className="sm:col-span-6">
            <label
              htmlFor="bio"
              className="block text-sm font-medium leading-6 text-white sm:pt-1.5 pb-1.5"
            >
              Profile text
            </label>
            <div className="mt-2 sm:col-span-2 sm:mt-0">
              <textarea
                defaultValue={agentInfo.bio}
                id="bio"
                name="bio"
                rows={3}
                className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                This is the main text that will be displayed on your profile.
                Less than 250 characters is ideal.
              </p>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="facebookUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Facebook URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.facebookUrl}
                type="text"
                name="facebookUrl"
                id="facebookUrl"
                autoComplete="facebookUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your Facebook profile.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="instagramUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Instagram URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.instagramUrl}
                type="text"
                name="instagramUrl"
                id="instagramUrl"
                autoComplete="instagramUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your Instagram page.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="linkedinUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              LinkedIn URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.linkedinUrl}
                type="text"
                name="linkedinUrl"
                id="linkedinUrl"
                autoComplete="linkedinUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your LinkedIn profile.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="twitterUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              X URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.twitterUrl}
                type="text"
                name="twitterUrl"
                id="twitterUrl"
                autoComplete="twitterUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your X profile.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="youtubeUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Youtube URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.youtubeUrl}
                type="text"
                name="youtubeUrl"
                id="youtubeUrl"
                autoComplete="youtubeUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your Youtube page.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="tiktokUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              TikTok URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.tiktokUrl}
                type="text"
                name="tiktokUrl"
                id="tiktokUrl"
                autoComplete="tiktokUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your TikTok profile.
              </p>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="websiteUrl"
              className="block text-sm font-semibold leading-6 text-white"
            >
              Website URL
            </label>
            <div className="mt-2.5">
              <input
                defaultValue={agentInfo.websiteUrl}
                type="text"
                step="1"
                name="websiteUrl"
                id="websiteUrl"
                autoComplete="websiteUrl"
                className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
              />
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Provide a link to your professional website.
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end items-center m-1 p-1 align-center w-full">
          <div className="flex justify-end gap-x-6">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  Saving...
                </>
              ) : (
                "Save Agent Info"
              )}
            </button>
          </div>
        </div>
      </form>

      <NotificationModal
        isOpen={notification.isOpen}
        onClose={closeNotification}
        type={notification.type}
        title={notification.title}
        message={notification.message}
      />
    </div>
  );
}
