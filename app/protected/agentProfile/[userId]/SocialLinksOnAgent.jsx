import { GlobeAltIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function SocialLinksOnAgent({ agentInfo }) {
  return (
    <div className="flex flex-row">
      {agentInfo.websiteUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4 rounded-xl">
            <Link target="_blank" href={agentInfo.websiteUrl}>
              <GlobeAltIcon className="h-9 w-9 flex-shrink-0 text-green-500" />{" "}
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.tiktokUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4 rounded-xl">
            <Link target="_blank" href={agentInfo.tiktokUrl}>
              <Image
                // className="rounded-xl"
                src="/logos/tiktok_logo_3.png"
                alt="tiktokUrl"
                width="37"
                height="37"
              />
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.facebookUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4">
            <Link target="_blank" href={agentInfo.facebookUrl}>
              <Image
                src="/logos/facebook_logo.png"
                alt="facebookUrl"
                width="32"
                height="32"
              />
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.instagramUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4">
            <Link target="_blank" href={agentInfo.instagramUrl}>
              <Image
                src="/logos/instagram_logo.png"
                alt="instagramUrl"
                width="32"
                height="32"
              />
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.linkedinUrl ? (
        <div className="sm:flex mt-1">
          <div className="px-2 mb-3  flex-shrink-0 sm:mb-0 sm:mr-4">
            <Link target="_blank" href={agentInfo.linkedinUrl}>
              <Image
                src="/logos/linkedin_logo.png"
                alt="linkedinUrl"
                width="35"
                height="35"
              />
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.twitterUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4">
            <Link target="_blank" href={agentInfo.twitterUrl}>
              <Image
                src="/logos/x_logo.png"
                alt="twitterUrl"
                width="25"
                height="25"
              />
            </Link>
          </div>
        </div>
      ) : null}
      {agentInfo.youtubeUrl ? (
        <div className="sm:flex">
          <div className="px-2 mb-4 mt-1 flex-shrink-0 sm:mb-0 sm:mr-4">
            <Link target="_blank" href={agentInfo.youtubeUrl}>
              <Image
                src="/logos/youtube_logo.png"
                alt="youtubeUrl"
                width="110"
                height="20"
              />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
