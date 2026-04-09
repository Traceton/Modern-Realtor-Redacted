"use client";
import { useAppContext } from "@/app/components/context/AppWrapper";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function GetHelpInternalForm({ session }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const phoneNumber = value.replace(/\D/g, "");

    // Format as 111-111-1111
    if (phoneNumber.length <= 3) {
      return phoneNumber;
    } else if (phoneNumber.length <= 6) {
      return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3)}`;
    } else {
      return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(
        3,
        6
      )}-${phoneNumber.slice(6, 10)}`;
    }
  };

  const handlePhoneChange = (event) => {
    const formatted = formatPhoneNumber(event.target.value);
    event.target.value = formatted;
  };

  const submitReport = async (event) => {
    event.preventDefault();

    if (event.target.catcher.value) {
      return;
    }

    setIsSubmitting(true);

    // Small delay to ensure spinner renders
    await new Promise((resolve) => setTimeout(resolve, 100));

    const res = await fetch(`/api/unprotected/reports`, {
      body: JSON.stringify({
        description: event.target.description.value,
        email: event.target.email.value,
        phoneNumber: event.target.phoneNumber.value,
        internal: true,
      }),
      headers: {
        "User-Agent": "*",
        "Content-Type": "application/json",
      },
      method: "POST",
    });

    let reportResponse = await res.json();

    if (reportResponse.message_type === "success") {
      setMessage(
        <div className="absolute inset-x-0 bottom-0 bg-emerald-500 text-white text-center py-3 px-4 text-sm font-medium">
          ✓ {reportResponse.message} We&apos;ll get back to you soon!
        </div>
      );
      // Clear form description
      event.target.description.value = "";
      setIsSubmitting(false);

      // Hide message after 5 seconds
      setTimeout(() => setMessage(""), 5000);
    } else {
      setMessage(
        <div className="absolute inset-x-0 bottom-0 bg-red-500 text-white text-center py-3 px-4 text-sm font-medium">
          ✕{" "}
          {reportResponse.message ||
            reportResponse.error ||
            "Unable to submit. Please try again later or use another contact method."}
        </div>
      );
      setIsSubmitting(false);

      // Hide message after 5 seconds
      setTimeout(() => setMessage(""), 5000);
    }
  };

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
              How can we help?
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Feel free to reach out to us with any questions or concerns. We
              will get back with you as soon as possible.
            </p>
            <p className="mt-4 text-base leading-7 text-gray-400">
              <Link
                href="/protected/myAccount"
                className="font-semibold text-white hover:text-gray-300 transition-colors"
              >
                ← Back to my account
              </Link>
            </p>
          </div>
        </div>
        {message}

        <form
          onSubmit={submitReport}
          className="px-6 pb-24 pt-20 sm:pb-32 lg:px-8 lg:py-48"
        >
          <div className="mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold leading-6 text-white"
                >
                  Description
                </label>
                <div className="mt-2.5">
                  <textarea
                    required
                    id="description"
                    name="description"
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6 placeholder:text-gray-500"
                  />
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Let us know what we can help you with.
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-6 text-white"
                >
                  Email
                </label>
                <div className="mt-2.5">
                  <input
                    required
                    defaultValue={session.data.user.email}
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6 placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-semibold leading-6 text-white"
                >
                  Phone number{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <div className="mt-2.5">
                  <input
                    type="tel"
                    name="phoneNumber"
                    id="phoneNumber"
                    autoComplete="tel"
                    onChange={handlePhoneChange}
                    maxLength="12"
                    placeholder="123-456-7890"
                    className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6 placeholder:text-gray-500"
                  />
                </div>
              </div>

              {/* CATCHER - Hidden field to prevent bot submissions */}
              <div className="sm:col-span-2 hidden">
                <label
                  htmlFor="catcher"
                  className="block text-sm font-semibold leading-6 text-white"
                >
                  phone number
                </label>
                <div className="mt-2.5">
                  <input
                    type="tel"
                    name="catcher"
                    id="catcher"
                    autoComplete="off"
                    tabIndex="-1"
                    className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
              >
                {isSubmitting && (
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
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
                )}
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
