import { useState } from "react";

export default function WaitlistFormSection() {
  const [userType, setUserType] = useState("Home Buyer/Seller");

  const submitEmailToWaitlist = async (event) => {
    event.preventDefault();

    const res = await fetch(`/api/unprotected/waitlistContacts`, {
      body: JSON.stringify({
        email: event.target.email.value,
        userType: userType,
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
      alert(
        "There was an problem adding you to the waitlist. Please try again. If you have already signed up, you won't be able to sign up again."
      );
    } else {
      console.log(response);
      alert("You have been added to the waitlist!");
    }
  };

  return (
    <div className=" sm:py-24">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="relative isolate flex flex-col gap-10 overflow-hidden bg-gray-900 px-6 py-24 shadow-2xl sm:rounded-3xl sm:px-24 xl:flex-row xl:items-center xl:py-32">
          <div className="max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:col-span-7">
            <h2 className="inline sm:block lg:inline xl:block">
              Ready to make the switch?
            </h2>{" "}
            <p className="inline sm:block lg:inline xl:block">
              Sign up for our waitlist.
            </p>
          </div>
          <form className="w-full max-w-md" onSubmit={submitEmailToWaitlist}>
            <div className="flex flex-col gap-y-4 ">
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="min-w-0 flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6"
                placeholder="Enter your email"
              />
              <label htmlFor="userType" className="sr-only">
                Buyer/Seller or Agent?
              </label>
              <select
                required
                name="userType"
                className="min-w-auto flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6"
                value={userType}
                onChange={(e) => {
                  setUserType(e.target.value);
                }}
              >
                <option value="Home Buyer/Seller">Home Buyer/Seller</option>
                <option value="Real Estate Agent">Real Estate Agent</option>
              </select>
              <button
                type="submit"
                className="flex-none rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Notify me
              </button>
            </div>
            {/* <p className="mt-4 text-sm leading-6 text-gray-300">
              We care about your data. Read our{" "}
              <a href="#" className="font-semibold text-white">
                privacy&nbsp;policy
              </a>
              .
            </p> */}
          </form>
          <svg
            viewBox="0 0 1024 1024"
            className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2"
            aria-hidden="true"
          >
            <circle
              cx={512}
              cy={512}
              r={512}
              fill="url(#759c1415-0410-454c-8f7c-9a820de03641)"
              fillOpacity="0.7"
            />
            <defs>
              <radialGradient
                id="759c1415-0410-454c-8f7c-9a820de03641"
                cx={0}
                cy={0}
                r={1}
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(512 512) rotate(90) scale(512)"
              >
                <stop stopColor="#7775D6" />
                <stop offset={1} stopColor="#E935C1" stopOpacity={0} />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
