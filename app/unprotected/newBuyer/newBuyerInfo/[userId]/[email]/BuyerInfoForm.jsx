"use client";
import BeforeContinueComponent from "@/app/components/auth/BeforeContinueComponent";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BuyerInfoForm({ buyerId, email }) {
  const [buyerInfoSaved, setBuyerInfoSaved] = useState(false);
  const [currentState, setCurrentState] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  let decodedEmail = decodeURIComponent(email);

  const router = useRouter();

  const submitBuyerInfo = async (event) => {
    event.preventDefault();

    // CATCHER helps prevent unwanted submissions
    if (event.target.catcher.value) {
      return;
    }

    const res = await fetch(`/api/unprotected/buyerInfo`, {
      body: JSON.stringify({
        userId: buyerId,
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
      method: "POST",
    });

    let response = await res.json();
    if (response.error) {
      console.log(response.error);
      alert("There was an problem submitting your information");
    } else {
      signIn("email", {
        email: decodedEmail,
        redirect: false,
      }).then(() => {
        setBuyerInfoSaved(true);
      });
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
        alert("There was an problem getting the states");
      } else {
        setStates(stateResponse.states);
      }
    };
    getStates();
  }, []);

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
        alert("There was an problem getting the cities");
      } else {
        setCities(cityResponse.cities);
      }
    };
    getCities();
  }, [currentState]);

  if (!states) {
    alert("There was an problem getting available states");
  }

  return (
    <div className="relative isolate bg-gray-900 min-h-full">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        <div className="relative px-6 pb-20 pt-24 sm:pt-32 lg:static lg:px-8 lg:py-72">
          <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
            <div className="absolute inset-y-0 left-0 -z-10 w-full overflow-hidden ring-1 ring-white/5 lg:w-1/2">
              <svg
                className="absolute inset-0 h-full w-full stroke-gray-700 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="54f88622-e7f8-4f1d-aaf9-c2f5e46dd1f2"
                    width={200}
                    height={200}
                    x="100%"
                    y={-1}
                    patternUnits="userSpaceOnUse"
                  >
                    <path d="M130 200V.5M.5 .5H200" fill="none" />
                  </pattern>
                </defs>
                <svg
                  x="100%"
                  y={-1}
                  className="overflow-visible fill-gray-800/20"
                >
                  <path d="M-470.5 0h201v201h-201Z" strokeWidth={0} />
                </svg>
                <rect
                  width="100%"
                  height="100%"
                  strokeWidth={0}
                  fill="url(#54f88622-e7f8-4f1d-aaf9-c2f5e46dd1f2)"
                />
              </svg>
              <div
                className="absolute -left-56 top-[calc(100%-13rem)] transform-gpu blur-3xl lg:left-[max(-14rem,calc(100%-59rem))] lg:top-[calc(50%-7rem)]"
                aria-hidden="true"
              >
                <div
                  className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-br from-[#80caff] to-[#4f46e5] opacity-20"
                  style={{
                    clipPath:
                      "polygon(74.1% 56.1%, 100% 38.6%, 97.5% 73.3%, 85.5% 100%, 80.7% 98.2%, 72.5% 67.7%, 60.2% 37.8%, 52.4% 32.2%, 47.5% 41.9%, 45.2% 65.8%, 27.5% 23.5%, 0.1% 35.4%, 17.9% 0.1%, 27.6% 23.5%, 76.1% 2.6%, 74.1% 56.1%)",
                  }}
                />
              </div>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Find your home.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              This info is used to help real estate agents make you an informed
              offer.
            </p>
          </div>
        </div>
        {buyerInfoSaved ? (
          <div className="h-screen">
            <BeforeContinueComponent />
          </div>
        ) : null}
        {!buyerInfoSaved ? (
          <form
            onSubmit={submitBuyerInfo}
            className="px-6 pb-24 pt-20 sm:pb-32 lg:px-8 lg:py-20"
          >
            <div className="mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="timeline"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    How soon are you looking to purchase?
                  </label>

                  <div className="mt-2">
                    <select
                      id="timeline"
                      name="timeline"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>I&apos;m not sure</option>
                      <option>Less than 3 months</option>
                      <option>3-6 months</option>
                      <option>6-12 months</option>
                      <option>A year or more</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="destinationCityAsWrittenByUser"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    What city or area you are moving to?
                  </label>
                  <div className="mt-2.5">
                    <input
                      required
                      defaultValue=""
                      type="text"
                      name="destinationCityAsWrittenByUser"
                      id="destinationCityAsWrittenByUser"
                      autoComplete="destinationCityAsWrittenByUser"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="destinationState"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    State you are moving to.
                  </label>

                  <div className="mt-2">
                    <select
                      required
                      onChange={(e) => {
                        setCurrentState(e.target.value);
                      }}
                      id="destinationState"
                      name="destinationState"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option value="">Select a state</option>
                      {states.map((state) => {
                        if (state.live === true) {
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
                {cities.length > 0 && currentState ? (
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="destinationCity"
                      className="block text-sm font-medium leading-6 text-white"
                    >
                      Service area
                    </label>

                    <div className="mt-2">
                      <select
                        onChange={(e) => {
                          setCurrentCity(e.target.value);
                        }}
                        required
                        id="destinationCity"
                        name="destinationCity"
                        className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                      >
                        <option value="">Select the nearest city</option>
                        {cities.map((city) => {
                          if (city.live === true) {
                            return (
                              <option key={city.id} value={city.id}>
                                {city.name}
                              </option>
                            );
                          }
                        })}
                      </select>
                      <p className="mt-3 text-sm leading-6 text-gray-600">
                        Select the city closest to where you want to purchase a
                        home.
                      </p>
                    </div>
                  </div>
                ) : null}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="preApproved"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Are you pre approved for a loan?
                  </label>

                  <div className="mt-2">
                    <select
                      id="preApproved"
                      name="preApproved"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Estimated budget
                  </label>

                  <div className="mt-2">
                    <select
                      id="budget"
                      name="budget"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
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
                <div className="sm:col-span-2">
                  <label
                    htmlFor="investor"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Are you a real estate investor?
                  </label>

                  <div className="mt-2">
                    <select
                      id="investor"
                      name="investor"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="sellingStatus"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Is this your first time buying a home?
                  </label>

                  <div className="mt-2">
                    <select
                      id="sellingStatus"
                      name="sellingStatus"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="homeDiscoveryExpectations"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    When searching for a home, how involved do you want to be?
                  </label>

                  <div className="mt-2">
                    <select
                      id="homeDiscoveryExpectations"
                      name="homeDiscoveryExpectations"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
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

                <div className="sm:col-span-2">
                  <label
                    htmlFor="bedroomsWanted"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    How many bedrooms do you want?
                  </label>

                  <div className="mt-2">
                    <select
                      id="bedroomsWanted"
                      name="bedroomsWanted"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>1+</option>
                      <option>2+</option>
                      <option>3+</option>
                      <option>4+</option>
                      <option>5+</option>
                      <option>6+</option>
                      <option>
                        I&apos;ll take a open concept cabin please.
                      </option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="bathroomsWanted"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    How many bathrooms do you want?
                  </label>

                  <div className="mt-2">
                    <select
                      id="bathroomsWanted"
                      name="bathroomsWanted"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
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

                <div className="sm:col-span-2">
                  <label
                    htmlFor="hoaWanted"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    Do you want an HOA?
                  </label>

                  <div className="mt-2">
                    <select
                      id="hoaWanted"
                      name="hoaWanted"
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 [&_*]:text-black"
                    >
                      <option>I&apos;m open to either.</option>
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="squareFeetWanted"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    Square feet desired
                  </label>
                  <div className="mt-2.5">
                    <input
                      defaultValue=""
                      type="text"
                      name="squareFeetWanted"
                      id="squareFeetWanted"
                      autoComplete="squareFeetWanted"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="specialRequirements"
                    className="block text-sm font-medium leading-6 text-white sm:pt-1.5 pb-1.5"
                  >
                    Do you have any special requirements for the home?
                  </label>
                  <div className="mt-2 sm:col-span-2 sm:mt-0">
                    <textarea
                      id="specialRequirements"
                      name="specialRequirements"
                      placeholder="Ex: I want a pool, a big yard, and a 3 car garage."
                      rows={2}
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      Use this to write any other info you think is important
                      for an agent to know.
                    </p>
                  </div>
                </div>
                {/* CATCHER */}
                <div className="sm:col-span-1 hidden">
                  <label
                    htmlFor="catcher"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    email
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="email"
                      name="catcher"
                      id="catcher"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                {/* CATCHER */}
                {/* <div className="sm:col-span-2">
                  <label
                    htmlFor="extraInfoForAgent"
                    className="block text-sm font-medium leading-6 text-white sm:pt-1.5 pb-1.5"
                  >
                    Anything you want your agent to know?
                  </label>
                  <div className="mt-2 sm:col-span-2 sm:mt-0">
                    <textarea
                      id="extraInfoForAgent"
                      name="extraInfoForAgent"
                      rows={3}
                      className="block w-full rounded-md border-0 bg-white/5 py-1.5 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      Use this to write any other info you think is important
                      for your possible agent to know.
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="mt-8 flex justify-end">
                <button
                  type="submit"
                  className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  Next
                </button>
              </div>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
