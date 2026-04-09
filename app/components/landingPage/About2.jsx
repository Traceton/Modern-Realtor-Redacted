import React from "react";
import WaitlistComponent from "../waitlist/WaitlistComponent";
import WaitlistFaqSection from "../waitlist/WaitlistFaqSection";
import Pricing from "./Pricing";
import {
  EyeSlashIcon,
  CurrencyDollarIcon,
  GiftIcon,
  StarIcon,
  UserIcon,
  UsersIcon,
  CheckBadgeIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import HowItWorks from "./HowItWorks";

export default function About2({ clientSignUpLink }) {
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Hero Section */}
      <div className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-2">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-blue-400/30 mb-8">
              <span className="text-blue-300 text-sm font-medium">
                🚀 How It Works
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Simple. Fast. Better.
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Real estate the way it should be. Agents compete for your
              business, you get better service and save money. No more settling
              for average.
            </p>
          </div>

          {/* How It Works Flow */}
          <div className="mb-20">
            <HowItWorks />
          </div>

          {/* For Buyers & Sellers vs Realtors */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Buyers & Sellers Section */}
            <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm rounded-3xl p-10 border border-white/10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white text-3xl mb-6">
                  🏠
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  For Buyers & Sellers
                </h3>
                <p className="text-gray-300">
                  Submit details. Get competing offers from top agents.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: "💰",
                    title: "Always Free",
                    description: "Our service costs you nothing.",
                  },
                  {
                    icon: "🔒",
                    title: "Complete Privacy",
                    description: "No spam calls until you choose an agent.",
                  },
                  {
                    icon: "💵",
                    title: "Your Ideal Agent",
                    description:
                      "Choose based on service, not just commission.",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-green-500/5 border border-emerald-400/20"
                  >
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-300 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Realtors Section */}
            <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm rounded-3xl p-10 border border-white/10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl mb-6">
                  💼
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  For Real Estate Agents
                </h3>
                <p className="text-gray-300">
                  Quality leads. Fair competition. Grow your business.
                </p>
              </div>

              {/* <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/5 rounded-xl p-4 border border-blue-400/20 mb-8">
                <p className="text-gray-300 text-sm">
                  <span className="font-semibold text-white">
                    Expanding Nationwide!
                  </span>
                  <Link
                    href="/unprotected/getHelp"
                    target="_blank"
                    className="text-cyan-400 hover:text-cyan-300 font-semibold ml-1"
                  >
                    Request your market →
                  </Link>
                </p>
              </div> */}

              <div className="space-y-6">
                {[
                  {
                    icon: "🏆",
                    title: "Quality Over Price",
                    description: "Win with service, not just low rates.",
                  },
                  {
                    icon: "✅",
                    title: "FCC Compliant",
                    description: "All leads provide proper consent.",
                  },
                  {
                    icon: "🎉",
                    title: "Review Process",
                    description:
                      "We have a short review process to make sure you are licensed and in good standing with your local real estate board.",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/5 border border-blue-400/20"
                  >
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-300 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Success Stories / Social Proof */}
          {/* <div className="text-center mb-20">
            <h3 className="text-2xl font-bold text-white mb-8">
              Trusted Results
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl mb-4">💰</div>
                <h4 className="text-2xl font-bold text-cyan-400 mb-2">
                  $2.3M+
                </h4>
                <p className="text-gray-300">Saved in commissions</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl mb-4">🏠</div>
                <h4 className="text-2xl font-bold text-cyan-400 mb-2">
                  5,000+
                </h4>
                <p className="text-gray-300">Successful transactions</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl mb-4">⭐</div>
                <h4 className="text-2xl font-bold text-cyan-400 mb-2">4.9/5</h4>
                <p className="text-gray-300">Average satisfaction</p>
              </div>
            </div>
          </div> */}

          {/* Pricing Section */}
          <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm rounded-3xl p-2 border border-white/10">
            <Pricing clientSignUpLink={clientSignUpLink} />
          </div>
        </div>
      </div>
    </div>
  );
}
