import { InformationCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function JustLaunchedInfoComponent() {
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
                  We just launched in your city! We suggest you wait to accept
                  any offers until you see at least 3 realtors displayed here.
                  It may take a few days before a city has enough realtors to
                  get moving.{" "}
                  <Link
                    target="_blank"
                    href="/protected/getHelpInternal"
                    className="font-bold text-white"
                  >
                    {" "}
                    Have any questions? <span aria-hidden="true">&rarr;</span>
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
