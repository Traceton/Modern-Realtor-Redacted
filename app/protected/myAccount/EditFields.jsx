"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AgentInfoEditFieldsForMyAccount from "./AgentInfoEditFieldsForMyAccount";
import PersonalInformationFields from "./PersonalInformationFields";
import NotificationEditFields from "./NotificationEditFields";
import LoadingPage from "@/app/components/auth/LoadingPage";
import ProfilePicture from "./ProfilePicture";

export default function EditFields({
  session,
  notificationSettings,
  defaultCity,
  defaultState,
  agentInfo,
}) {
  const router = useRouter();
  const [realtorLink, setRealtorLink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleReviewImportSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch("/api/protected/reviewImport", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ realtorLink }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage(
          "Request submitted successfully! We'll review and import your reviews soon."
        );
        setRealtorLink("");
      } else {
        setSubmitMessage(`Error: ${data.error || "Failed to submit request"}`);
      }
    } catch (error) {
      setSubmitMessage("Error: Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (session.status === "loading" || !session || !notificationSettings) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">Account Settings</h1>
          <p className="mt-2 text-slate-400">
            Manage your account information, preferences, and profile settings.
          </p>
        </div>

        <div className="space-y-8">
          {/* Personal Information Section */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-slate-700/50">
              <h2 className="text-xl font-semibold text-white">
                Personal Information
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Update your basic account details
              </p>
            </div>
            <div className="p-6">
              <PersonalInformationFields session={session} />
            </div>
          </div>

          {/* Agent Information Section - Only for Agents */}
          {session.data.user.roleId === 3 && agentInfo && (
            <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
              <div className="px-6 py-4 border-b border-slate-700/50">
                <h2 className="text-xl font-semibold text-white">
                  Agent Information
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Manage your professional details and service areas
                </p>
              </div>
              <div className="p-6">
                <AgentInfoEditFieldsForMyAccount
                  session={session}
                  agentInfo={agentInfo}
                  defaultCity={defaultCity}
                  defaultState={defaultState}
                />
              </div>
            </div>
          )}

          {/* Agent-Only Sections */}
          {session.data.user.roleId === 3 && (
            <>
              {/* Profile Management Section */}
              <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                <div className="px-6 py-4 border-b border-slate-700/50">
                  <h2 className="text-xl font-semibold text-white">
                    Profile Management
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Manage your profile picture and preview your public profile
                  </p>
                </div>
                <div className="p-6 space-y-8">
                  {/* Profile Picture Section */}
                  <div>
                    <h3 className="text-base font-medium text-white mb-4">
                      Profile Picture
                    </h3>
                    <ProfilePicture session={session} />
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-700/50"></div>

                  {/* Review Import Section */}
                  <div>
                    <h3 className="text-base font-medium text-white mb-4">
                      Import Realtor.com Reviews
                    </h3>
                    <p className="text-sm text-slate-400 mb-4">
                      Have reviews on Realtor.com? Submit your profile link and
                      we&apos;ll import them to your Modern Realtor profile.
                    </p>
                    <form
                      onSubmit={handleReviewImportSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label
                          htmlFor="realtorLink"
                          className="block text-sm font-medium text-slate-300 mb-2"
                        >
                          Realtor.com Profile URL
                        </label>
                        <input
                          type="url"
                          id="realtorLink"
                          value={realtorLink}
                          onChange={(e) => setRealtorLink(e.target.value)}
                          placeholder="https://www.realtor.com/..."
                          required
                          className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          type="submit"
                          disabled={isSubmitting || !realtorLink}
                          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Request"}
                        </button>
                      </div>
                      {submitMessage && (
                        <p
                          className={`text-sm ${
                            submitMessage.startsWith("Error")
                              ? "text-red-400"
                              : "text-green-400"
                          }`}
                        >
                          {submitMessage}
                        </p>
                      )}
                    </form>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-700/50"></div>

                  {/* Profile Preview Section */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-medium text-white">
                        Preview your profile
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">
                        See how clients will view your public profile after
                        saving changes
                      </p>
                    </div>
                    <a
                      href={`/protected/agent/profilePreview/${session.data.user.id}`}
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                    >
                      Preview Profile
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Notifications Section */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-slate-700/50">
              <h2 className="text-xl font-semibold text-white">
                Notifications
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Configure how you receive updates and alerts
              </p>
            </div>
            <div className="p-6">
              <NotificationEditFields
                session={session}
                notificationSettings={notificationSettings}
              />
            </div>
          </div>

          {/* Support & Help Section */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-slate-700/50">
              <h2 className="text-xl font-semibold text-white">
                Support & Feedback
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Get help and share your feedback with our team
              </p>
            </div>
            <div className="p-6 space-y-4">
              {/* Support */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h3 className="text-base font-medium text-white">
                    Contact Support
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Get help from our support team - we&apos;ll respond as soon
                    as possible
                  </p>
                </div>
                <a
                  href="/protected/getHelpInternal"
                  className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-semibold rounded-lg hover:bg-slate-500 transition-all duration-200"
                >
                  Get Help
                </a>
              </div>

              <div className="border-t border-slate-700/50 pt-4">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <h3 className="text-base font-medium text-white">
                      Feature Requests
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Share your ideas and help us improve our platform
                    </p>
                  </div>
                  <a
                    href="/protected/featureRequests"
                    className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-semibold rounded-lg hover:bg-slate-500 transition-all duration-200"
                  >
                    Submit Request
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Management Section - Only for Agents */}
          {session.data.user.roleId === 3 && (
            <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
              <div className="px-6 py-4 border-b border-slate-700/50">
                <h2 className="text-xl font-semibold text-white">
                  Subscription & Billing
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Manage your subscription and payment methods
                </p>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-medium text-white">
                      Manage payments and subscription
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Update payment methods, view invoices, and manage your
                      subscription
                    </p>
                  </div>
                  <a
                    target="_blank"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_CUSTOMER_PORTAL_LINK}?prefilled_email=${session.data.user.email}`}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-all duration-200"
                  >
                    Manage Subscription
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Sign Out Section */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            <div className="px-6 py-4 border-b border-slate-700/50">
              <h2 className="text-xl font-semibold text-white">
                Account Actions
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Manage your account session
              </p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-medium text-white">Sign Out</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Sign out of your account on this device
                  </p>
                </div>
                <button
                  onClick={() => router.push("/api/auth/signout")}
                  type="button"
                  className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-all duration-200"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
