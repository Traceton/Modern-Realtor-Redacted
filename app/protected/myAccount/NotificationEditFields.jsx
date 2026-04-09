import React, { useState } from "react";
import NotificationModal from "@/app/components/other/NotificationModal";

export default function NotificationEditFields({
  notificationSettings,
  session,
}) {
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

  const updateNotificationSettings = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      let href;

      if (notificationSettings.notificationSettings) {
        href = `/api/protected/notificationSettings/${session.data.user.id}`;
      } else {
        href = `/api/protected/notificationSettings`;
      }

      const notificationResponse = await fetch(href, {
        body: JSON.stringify({
          userId: session.data.user.id,
          email: event.target.emailNotification.checked,
          sms: event.target.smsNotification.checked,
        }),
        headers: {
          "User-Agent": "*",
          "Content-Type": "application/json",
        },
        method: notificationSettings.notificationSettings ? "PATCH" : "POST",
      });

      let res = await notificationResponse.json();
      if (res.message_type !== "success") {
        showNotification(
          "error",
          "Update Failed",
          "There was an error updating your notification settings. Please try again."
        );
      } else {
        showNotification(
          "success",
          "Settings Updated",
          "Your notification preferences have been saved successfully."
        );
      }
    } catch (error) {
      showNotification(
        "error",
        "Update Failed",
        "An unexpected error occurred while updating your notification settings."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={updateNotificationSettings}>
        <div className="space-y-6">
          <p className="text-sm text-slate-400">
            Choose how you&apos;d like to be notified about offers, account
            changes, and updates.
          </p>

          <div className="space-y-6">
            <fieldset>
              <div className="space-y-4">
                <div className="relative flex gap-x-3">
                  <div className="flex h-6 items-center">
                    <input
                      defaultChecked={
                        notificationSettings?.notificationSettings?.email
                      }
                      id="emailNotification"
                      name="emailNotification"
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-600/50 bg-slate-700/50 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-800 transition-all duration-200"
                    />
                  </div>
                  <div className="text-sm leading-6">
                    <label
                      htmlFor="emailNotification"
                      className="font-medium text-white"
                    >
                      Email Notifications
                    </label>
                    <p className="text-slate-400">
                      Receive notifications via email
                    </p>
                  </div>
                </div>

                <div className="relative flex gap-x-3">
                  <div className="flex h-6 items-center">
                    <input
                      defaultChecked={
                        notificationSettings?.notificationSettings?.sms
                      }
                      id="smsNotification"
                      name="smsNotification"
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-600/50 bg-slate-700/50 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-800 transition-all duration-200"
                    />
                  </div>
                  <div className="text-sm leading-6">
                    <label
                      htmlFor="smsNotification"
                      className="font-medium text-white"
                    >
                      SMS / Text Notifications
                    </label>
                    <p className="text-slate-400">
                      Receive notifications via SMS text messages
                    </p>
                  </div>
                </div>
              </div>
            </fieldset>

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
                  "Save Preferences"
                )}
              </button>
            </div>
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
