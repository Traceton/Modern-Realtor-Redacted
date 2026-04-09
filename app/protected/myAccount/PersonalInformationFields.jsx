"use client";
import LoadingPage from "@/app/components/auth/LoadingPage";
import NotificationModal from "@/app/components/other/NotificationModal";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PersonalInformationFields({ session }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  const showNotification = (type, title, message) => {
    setNotification({ isOpen: true, type, title, message });
  };

  const closeNotification = () => {
    setNotification({ ...notification, isOpen: false });
  };

  const updateAccount = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(
        `/api/protected/users/${session.data.user.id}`,
        {
          body: JSON.stringify({
            firstName: event.target.firstName.value,
            lastName: event.target.lastName.value,
            phoneNumber: event.target.phoneNumber.value,
          }),
          headers: {
            "User-Agent": "*",
            "Content-Type": "application/json",
          },
          method: "PATCH",
        }
      );

      let res = await response.json();
      if (res.message_type !== "success") {
        showNotification(
          "error",
          "Update Failed",
          "There was an error updating your personal information. Please try again."
        );
      } else {
        showNotification(
          "success",
          "Update Successful",
          "Your personal information has been updated successfully."
        );
      }
    } catch (error) {
      showNotification(
        "error",
        "Update Failed",
        "An unexpected error occurred while updating your personal information."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (session.status === "loading" || !session) {
    return <LoadingPage />;
  }

  return (
    <div>
      <form onSubmit={updateAccount}>
        <div className="space-y-6">
          <p className="text-sm text-slate-400">
            Please contact support to change your email address.
          </p>

          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium leading-6 text-white mb-2"
              >
                First name
              </label>
              <input
                defaultValue={session.data.user.firstName}
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                className="block w-full rounded-lg border-0 bg-slate-700/50 py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-600/50 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 transition-all duration-200"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium leading-6 text-white mb-2"
              >
                Last name
              </label>
              <input
                defaultValue={session.data.user.lastName}
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                className="block w-full rounded-lg border-0 bg-slate-700/50 py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-600/50 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 transition-all duration-200"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium leading-6 text-white mb-2"
              >
                Email address
              </label>
              <input
                disabled
                defaultValue={session.data.user.email}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="block w-full rounded-lg border-0 bg-slate-700/30 py-2.5 px-3 text-slate-400 shadow-sm ring-1 ring-inset ring-slate-600/30 sm:text-sm sm:leading-6 cursor-not-allowed opacity-60"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium leading-6 text-white mb-2"
              >
                Phone number
              </label>
              <input
                defaultValue={session.data.user.phoneNumber}
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                autoComplete="tel"
                className="block w-full rounded-lg border-0 bg-slate-700/50 py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-slate-600/50 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex justify-end">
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
                "Save Changes"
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
