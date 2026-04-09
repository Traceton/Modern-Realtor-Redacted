"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import BasicOffersOnBuyerInfo from "./BasicOffersOnBuyerInfo";

export default function BuyerInfoForm({ buyerId }) {
  const router = useRouter();
  const [buyerInfo, setBuyerInfo] = useState(null);
  const [currentState, setCurrentState] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const submitBuyerInfo = async (event) => {
    event.preventDefault();

    // this does this work as a unprotected user?
    const res = await fetch(`/api/protected/buyerInfo/${buyerInfo.id}`, {
      body: JSON.stringify({
        // need userId to be sent here also
        userId: buyerInfo.userId,
        timeline: event.target.timeline.value,
        destinationState: currentState,
        destinationCity: currentCity,
        destinationCityAsWrittenByUser:
          event.target.destinationCityAsWrittenByUser.value,
        preApproved: event.target.preApproved.value,
        budget: event.target.budget.value,
        investor: event.target.investor.value,
        sellingStatus: event.target.sellingStatus.value,
        homeDiscoveryExpectations: event.target.homeDiscoveryExpectations.value,
        bedroomsWanted: event.target.bedroomsWanted.value,
        bathroomsWanted: event.target.bathroomsWanted.value,
        hoaWanted: event.target.hoaWanted.value,
        squareFeetWanted: event.target.squareFeetWanted.value,
        specialRequirements: event.target.specialRequirements.value,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "PATCH",
    });

    let response = await res.json();
    if (response.error) {
      console.log(response.error);
      alert("There was an problem updating your information");
    } else {
      alert("Your information has been saved.");
    }
  };

  useEffect(() => {
    let getBuyerInfo = async () => {
      const res = await fetch(
        `/api/protected/buyerInfo/buyerInfoFromBuyer/${buyerId}`,
        {
          headers: {
            "User-Agent": "*",
          },
        }
      );

      let response = await res.json();
      if (response.error) {
        console.log(response.error);
        alert("There was an problem updating your information");
      } else {
        setBuyerInfo(response.buyerInfo);
        setCurrentState(response.buyerInfo.destinationState.id);
        setCurrentCity(response.buyerInfo.destinationCity.id);
      }
    };
    getBuyerInfo();
  }, [buyerId]);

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
        alert("There was an problem getting the states");
      } else {
        setStates(stateResponse.states);
      }
    };
    getStates();
  }, []);

  useEffect(() => {
    if (!buyerInfo) {
      return;
    }
    let getCities = async () => {
      const res = await fetch(
        `/api/unprotected/cities/citiesByState/${buyerInfo.destinationState.id}`,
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
        alert("There was an problem getting the cities");
      } else {
        setCities(cityResponse.cities);
      }
    };
    getCities();
  }, [buyerInfo]);

  if (!buyerInfo || !states) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 py-10 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Home Search Information
          </h1>
          <p className="mt-2 text-lg text-gray-300">
            Everything about your home search is here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Offers */}
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <div className="p-6">
              <BasicOffersOnBuyerInfo buyerId={buyerId} />
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 shadow-xl">
            <form onSubmit={submitBuyerInfo} className="p-6">
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="timeline"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    How soon are you looking to purchase?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.timeline}
                      id="timeline"
                      name="timeline"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>I&apos;m not sure</option>
                      <option>Less than 3 months</option>
                      <option>3-6 months</option>
                      <option>6-12 months</option>
                      <option>A year or more</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="destinationCityAsWrittenByUser"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    What city or area you are moving to?
                  </label>
                  <div className="mt-2">
                    <input
                      defaultValue={buyerInfo.destinationCityAsWrittenByUser}
                      type="text"
                      name="destinationCityAsWrittenByUser"
                      id="destinationCityAsWrittenByUser"
                      autoComplete="destinationCityAsWrittenByUser"
                      className="block w-full rounded-md border-0 bg-gray-700/50 px-3 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="destinationState"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    What state are you looking to buy in?
                  </label>
                  <div className="mt-2">
                    <select
                      onChange={(e) => {
                        setCurrentState(e.target.value);
                      }}
                      defaultChecked={buyerInfo.destinationState.name}
                      id="destinationState"
                      name="destinationState"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option value={buyerInfo.destinationState.id} selected>
                        {buyerInfo.destinationState.name}
                      </option>
                      {states.map((state) => {
                        if (
                          state.live === true &&
                          state.id !== buyerInfo.destinationState.id
                        ) {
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

                {cities.length > 0 && currentState && (
                  <div>
                    <label
                      htmlFor="destinationCity"
                      className="block text-sm font-medium leading-6 text-white"
                    >
                      What city is closest to where you want to buy?
                    </label>
                    <div className="mt-2">
                      <select
                        onChange={(e) => {
                          setCurrentCity(e.target.value);
                        }}
                        required
                        disabled={buyerInfo.acceptedOffer == true}
                        id="destinationCity"
                        name="destinationCity"
                        className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 disabled:opacity-50"
                      >
                        {buyerInfo.acceptedOffer == true ? (
                          <option value={buyerInfo.destinationCity.id} selected>
                            {buyerInfo.destinationCity.name} (Unable to change
                            service area after accepting an offer)
                          </option>
                        ) : (
                          <option value={buyerInfo.destinationCity.id} selected>
                            {buyerInfo.destinationCity.name}
                          </option>
                        )}

                        {cities.map((city) => {
                          if (
                            city.live === true &&
                            city.id !== buyerInfo.destinationCity.id
                          ) {
                            return (
                              <option key={city.id} value={city.id}>
                                {city.name}
                              </option>
                            );
                          }
                        })}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="preApproved"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Are you pre approved for a loan?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.preApproved}
                      id="preApproved"
                      name="preApproved"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Estimated budget
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.budget}
                      id="budget"
                      name="budget"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>I&apos;m not sure</option>
                      <option>Less than $100,000</option>
                      <option>$100,000 to $250,000</option>
                      <option>$250,000 to $500,000</option>
                      <option>$500,000 to $750,000</option>
                      <option>$750,000 to $1,000,000</option>
                      <option>$1,000,000 to $3,000,000</option>
                      <option>More than $3,000,000</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="investor"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Are you a real estate investor?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.investor}
                      id="investor"
                      name="investor"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sellingStatus"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Is this your first time buying a home?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.sellingStatus}
                      id="sellingStatus"
                      name="sellingStatus"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="homeDiscoveryExpectations"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    When searching for a home, how involved do you want to be?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.homeDiscoveryExpectations}
                      id="homeDiscoveryExpectations"
                      name="homeDiscoveryExpectations"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>
                        I want my agent to hear my wants and needs and find the
                        perfect home for me.
                      </option>
                      <option>
                        I will find all the homes and just want to be let in the
                        door.
                      </option>
                      <option>
                        I want to pick the homes we look at, but I&apos;m open
                        to seeing some the agent shows me.
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="bedroomsWanted"
                      className="block text-sm font-medium leading-6 text-white"
                    >
                      How many bedrooms do you want?
                    </label>
                    <div className="mt-2">
                      <select
                        defaultValue={buyerInfo.bedroomsWanted}
                        id="bedroomsWanted"
                        name="bedroomsWanted"
                        className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                      >
                        <option>1+</option>
                        <option>2+</option>
                        <option>3+</option>
                        <option>4+</option>
                        <option>5+</option>
                        <option>6+</option>
                        <option>Ill take a open concept cabin please</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bathroomsWanted"
                      className="block text-sm font-medium leading-6 text-white"
                    >
                      How many bathrooms do you want?
                    </label>
                    <div className="mt-2">
                      <select
                        defaultValue={buyerInfo.bathroomsWanted}
                        id="bathroomsWanted"
                        name="bathroomsWanted"
                        className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                      >
                        <option>1+</option>
                        <option>2+</option>
                        <option>3+</option>
                        <option>4+</option>
                        <option>5+</option>
                        <option>6+</option>
                        <option>Give me all of the bathrooms</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hoaWanted"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Do you want an HOA?
                  </label>
                  <div className="mt-2">
                    <select
                      defaultValue={buyerInfo.hoaWanted}
                      id="hoaWanted"
                      name="hoaWanted"
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      <option>I&apos;m open to either.</option>
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="squareFeetWanted"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Square feet desired
                  </label>
                  <div className="mt-2">
                    <input
                      defaultValue={buyerInfo.squareFeetWanted}
                      type="text"
                      name="squareFeetWanted"
                      id="squareFeetWanted"
                      autoComplete="squareFeetWanted"
                      className="block w-full rounded-md border-0 bg-gray-700/50 px-3 py-2 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="specialRequirements"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Do you have any special requirements for the home?
                  </label>
                  <div className="mt-2">
                    <textarea
                      defaultValue={buyerInfo.specialRequirements}
                      id="specialRequirements"
                      name="specialRequirements"
                      placeholder="Ex: I want a pool, a big yard, and a 3 car garage."
                      rows={3}
                      className="block w-full rounded-md border-0 bg-gray-700/50 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    />
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Use this to write any other info you think is important
                      for an agent to know.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-colors duration-200"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
