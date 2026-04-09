import { InformationCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function JustLaunchedInfoComponentForAgents() {
  return (
    <div className="flex p-4 ">
      <div className=" self-center sm:py-6 mx-auto w-full  sm:px-6 lg:px-6">
        <div className="rounded-md bg-gray-700 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <InformationCircleIcon
                className="h-5 w-5 text-white"
                aria-hidden="true"
              />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-bold text-white">Info</h3>
              <div className="mt-2 text-sm text-white">
                <p>
                  We just launched in your city! We don&apos;t advertise to
                  buyers and sellers until we have at least 3 local realtors
                  signed up. We want to make sure they have a few options to
                  choose from. It usually takes a few days before a city has
                  enough agents to get moving. Invite other local realtors to
                  speed up the process.{" "}
                  <Link
                    href="/protected/myAccount"
                    className="font-bold text-white"
                  >
                    {" "}
                    Make sure your profile is up to date{" "}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
