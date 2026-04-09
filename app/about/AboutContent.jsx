import {
  CloudArrowUpIcon,
  LockClosedIcon,
  ServerIcon,
} from "@heroicons/react/20/solid";
import { useState } from "react";
import Seller from "../protected/seller/page";
import BuyerContent from "./BuyerContent";
import SellerContent from "./SellerContent";
import AgentContent from "./AgentContent";

export default function AboutContent() {
  const [currentTab, setCurrentTab] = useState("sellers");
  let imageSRC =
    "https://images.unsplash.com/photo-1706214763347-3c0079933bf7?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  return (
    <div className="relative bg-gray-900 h-screen">
      <div className="mx-auto max-w-7xl lg:flex lg:justify-between lg:px-8 xl:justify-end">
        <div className="lg:flex lg:w-1/2 lg:shrink lg:grow-0 xl:absolute xl:inset-y-0 xl:right-1/2 xl:w-1/2">
          <div className="relative h-80 lg:-ml-8 lg:h-auto lg:w-full lg:grow xl:ml-0">
            <img
              alt=""
              src={imageSRC}
              className="absolute inset-0 h-full w-full bg-gray-50 object-cover"
            />
          </div>
        </div>
        <div className="px-6 lg:contents">
          <div className="mx-auto max-w-2xl pb-2 pt-16 sm:pb-6 sm:pt-20 lg:ml-8 lg:mr-0 lg:w-full lg:max-w-lg lg:flex-none lg:pt-20 xl:w-1/2">
            {/* <p className="text-base font-semibold leading-7 text-indigo-600">
              Save time
            </p> */}

            {/* <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {currentTab == "sellers" || currentTab == "buyers"
                ? "Save money"
                : "Make money"}
            </h1> */}
            {/* start tabs */}
            <div className="bg-gray-900 w-3/4 px-4 py-6 sm:px-6 lg:px-8 lg:pl-0 lg:pb-0 ">
              <div className="mx-auto max-w-7xl ">
                <div className="sm:hidden">
                  <label htmlFor="tabs" className="sr-only">
                    Select a tab
                  </label>
                  {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
                  <select
                    onChange={(e) => {
                      setCurrentTab(e.target.value);
                    }}
                    id="tabs"
                    name="tabs"
                    className="block w-full rounded-md border-none bg-white/5 py-2 pl-3 pr-10 text-base text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value={"sellers"}>For sellers</option>
                    <option value={"buyers"}>For buyers</option>
                    <option value={"agents"}>For agents</option>
                  </select>
                </div>
                <div className="hidden sm:block">
                  <nav className="flex border-b border-white/10 py-4">
                    <ul
                      role="list"
                      className="flex min-w-full flex-none gap-x-6 px-2 text-sm font-semibold leading-6 text-gray-400"
                    >
                      <li>
                        <button
                          onClick={() => {
                            setCurrentTab("sellers");
                          }}
                          className={
                            currentTab == "sellers" ? "text-indigo-400" : ""
                          }
                        >
                          For sellers
                        </button>
                      </li>

                      <li>
                        <button
                          onClick={() => {
                            setCurrentTab("buyers");
                          }}
                          className={
                            currentTab == "buyers" ? "text-indigo-400" : ""
                          }
                        >
                          For buyers
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => {
                            setCurrentTab("agents");
                          }}
                          className={
                            currentTab == "agents" ? "text-indigo-400" : ""
                          }
                        >
                          For agents
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
            {/* end tabs */}
            {currentTab == "sellers" ? <SellerContent /> : null}
            {currentTab == "buyers" ? <BuyerContent /> : null}
            {currentTab == "agents" ? <AgentContent /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
