"use client";

import { CheckIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function Pricing({ clientSignUpLink }) {
  const isBrowser = () => typeof window !== "undefined"; //The approach recommended by Next.js

  function scrollToTop() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Simple Pricing
          </span>
        </h2>
        <p className="text-gray-300">
          Free for buyers & sellers. $20/month for agents.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Buyers & Sellers Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-emerald-400/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white text-2xl mb-4">
                🏠
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Buyers & Sellers
              </h3>
              <p className="text-gray-300 text-sm">
                Agents compete for your business
              </p>
            </div>

            <div className="text-center mb-8">
              <span className="text-4xl font-bold text-white">Free</span>
              <p className="text-emerald-400 text-sm font-semibold mt-1">
                Always
              </p>
            </div>
            {clientSignUpLink ? (
              <a
                href={clientSignUpLink}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-xl py-3 px-6 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl block text-center mb-6"
              >
                Get Started Free
              </a>
            ) : (
              <button
                onClick={scrollToTop}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-xl py-3 px-6 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl mb-6"
              >
                Get Started Free
              </button>
            )}

            <ul className="space-y-3 text-sm">
              {[
                "No credit card required",
                "Complete privacy",
                "Verified agents",
                "Competitive offers",
                "Premium service",
              ].map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Agents Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-blue-400/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl mb-4">
                💼
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Real Estate Agents
              </h3>
              <p className="text-gray-300 text-sm">
                Quality leads that convert
              </p>
            </div>

            <div className="text-center mb-14">
              <span className="text-4xl font-bold text-white">$20</span>
              <span className="text-gray-300 text-lg">/month</span>
              {/* <p className="text-blue-400 text-sm font-semibold mt-1">
                90% off first month
              </p> */}
            </div>

            <a
              href="/unprotected/newAgent/newUser"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl py-3 px-6 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl block text-center mb-6"
            >
              Join Our Network
            </a>
            <ul className="space-y-3 text-sm">
              {[
                {
                  text: "FCC Compliant",
                  link: "https://docs.fcc.gov/public/attachments/DOC-408396A1.pdf",
                },
                { text: "Money back guarantee", link: "/moneybackGuarantee" },
                { text: "Custom offers", link: null },
                { text: "More sales volume", link: null },
                { text: "Brand awareness", link: null },
              ].map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  {feature.link ? (
                    <Link
                      href={feature.link}
                      target={
                        feature.link.startsWith("http") ? "_blank" : "_self"
                      }
                      className="text-gray-300 hover:text-blue-400 transition-colors"
                    >
                      {feature.text}
                    </Link>
                  ) : (
                    <span className="text-gray-300">{feature.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
