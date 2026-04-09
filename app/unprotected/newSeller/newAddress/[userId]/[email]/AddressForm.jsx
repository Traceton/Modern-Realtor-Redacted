"use client";
import BeforeContinueComponent from "@/app/components/auth/BeforeContinueComponent";
import { useAppContext } from "@/app/components/context/AppWrapper";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AddressForm({ sellerId, email }) {
  const [addressSaved, setAddressSaved] = useState(false);
  const [currentState, setCurrentState] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const decodedEmail = decodeURIComponent(email);

  const router = useRouter();

  const submitAddress = async (event) => {
    event.preventDefault();

    // CATCHER helps prevent unwanted submissions
    if (event.target.catcher.value) {
      return;
    }

    const res = await fetch(`/api/unprotected/addresses/connectCityAndState`, {
      body: JSON.stringify({
        userId: sellerId,
        street: event.target.street.value,
        cityAsWrittenByUser: event.target.cityAsWrittenByUser.value,
        cityId: currentCity,
        stateId: currentState,
        zip: event.target.zip.value,
        country: event.target.country.value,
        timeline: event.target.timeline.value,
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
        setAddressSaved(true);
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
    <div className="relative isolate bg-gray-900 min-h-screen">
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
              A few questions about your home.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              This info is used to help real estate agents make you a commission
              offer.{" "}
              <Link
                target="_blank"
                href="/about"
                className="font-bold text-white"
              >
                {" "}
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>
        </div>
        {addressSaved ? (
          <div className="">
            <BeforeContinueComponent />
          </div>
        ) : null}
        {!addressSaved ? (
          <form
            onSubmit={submitAddress}
            className="px-6 pb-24 pt-20 sm:pb-32 lg:px-8 lg:py-48"
          >
            <div className="mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="timeline"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    How soon are you looking to sell?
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
                    htmlFor="street"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    Street
                  </label>
                  <div className="mt-2.5">
                    <input
                      required
                      defaultValue=""
                      type="text"
                      name="street"
                      id="street"
                      autoComplete="street"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <label
                    htmlFor="cityAsWrittenByUser"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    City
                  </label>
                  <div className="mt-2.5">
                    <input
                      required
                      defaultValue=""
                      type="text"
                      name="cityAsWrittenByUser"
                      id="cityAsWrittenByUser"
                      autoComplete="cityAsWrittenByUser"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <label
                    htmlFor="state"
                    className="block text-sm font-medium leading-6 text-white"
                  >
                    State
                  </label>

                  <div className="mt-2">
                    <select
                      onChange={(e) => {
                        setCurrentState(e.target.value);
                      }}
                      required
                      id="state"
                      name="state"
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

                {/* <div className="sm:col-span-1">
                <label
                  htmlFor="state"
                  className="block text-sm font-semibold leading-6 text-white"
                >
                  State
                </label>
                <div className="mt-2.5">
                  <input
                    defaultValue="Tennessee"
                    type="text"
                    name="state"
                    id="state"
                    autoComplete="state"
                    className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                  />
                </div>
              </div> */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="zip"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    Zip Code
                  </label>
                  <div className="mt-2.5">
                    <input
                      required
                      defaultValue=""
                      type="text"
                      name="zip"
                      id="zip"
                      autoComplete="zip"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <label
                    htmlFor="country"
                    className="block text-sm font-semibold leading-6 text-white"
                  >
                    Country
                  </label>
                  <div className="mt-2.5">
                    <input
                      disabled
                      defaultValue="United States"
                      type="text"
                      name="country"
                      id="country"
                      autoComplete="country"
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                    />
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
                {cities.length > 0 ? (
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="city"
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
                        id="city"
                        name="city"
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
                    </div>
                  </div>
                ) : null}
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
