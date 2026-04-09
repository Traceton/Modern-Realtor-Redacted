import {
  CheckCircleIcon,
  DocumentMagnifyingGlassIcon,
  MapIcon,
  UserPlusIcon,
} from "@heroicons/react/20/solid";
import React from "react";

const timeline = [
  {
    id: 1,
    content: "Sign Up Free",
    description: "Completely free, NO  CARD REQUIRED.",
    icon: UserPlusIcon,
    iconBackground: "from-blue-500 to-cyan-600",
    stepColor: "text-blue-400",
  },
  {
    id: 2,
    content: "Get Offers",
    description: "Agents compete for your business.",
    icon: MapIcon,
    iconBackground: "from-emerald-500 to-green-600",
    stepColor: "text-emerald-400",
  },
  {
    id: 3,
    content: "Choose Your Agent",
    description: "Compare and select your favorite.",
    icon: DocumentMagnifyingGlassIcon,
    iconBackground: "from-orange-500 to-amber-600",
    stepColor: "text-orange-400",
  },
  {
    id: 4,
    content: "Close Deal",
    description: "Sign contract and get started.",
    icon: CheckCircleIcon,
    iconBackground: "from-purple-500 to-pink-600",
    stepColor: "text-purple-400",
  },
];

export default function HowItWorks() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              4 Simple Steps
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {timeline.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connection line for desktop */}
              {index < timeline.length - 1 && (
                <div className="hidden xl:block absolute top-6 -right-4 w-8 h-px bg-gradient-to-r from-cyan-400/50 to-transparent z-10"></div>
              )}

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 group hover:scale-105">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${step.iconBackground}`}
                  >
                    <step.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className={`text-sm font-semibold ${step.stepColor}`}>
                    Step {index + 1}
                  </div>
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {step.content}
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {step.description}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-cyan-400/30">
            <span className="text-cyan-300 text-sm font-medium">
              ✨ Takes just 2 minutes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
