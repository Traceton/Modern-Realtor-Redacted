import { InformationCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

export default function BeforeContinueComponent() {
  return (
    <div className="flex p-4 md:h-screen">
      <div className=" self-center sm:py-24 mx-auto w-full  sm:px-6 lg:px-8">
        <div className="rounded-md bg-gray-800 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <InformationCircleIcon
                className="h-5 w-5 text-white"
                aria-hidden="true"
              />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-white">
                Attention needed
              </h3>
              <div className="mt-2 text-sm text-white">
                <p>
                  Please confirm your email address before continuing.
                  Didn&apos;t recieve an email?{" "}
                  <Link
                    target="_blank"
                    href={`/api/auth/signin`}
                    className="font-bold text-white"
                  >
                    {" "}
                    Log in here <span aria-hidden="true">&rarr;</span>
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
