import Link from "next/link";
import React from "react";

export default function ViewPill({ content, resourceViewUrl }) {
  if (!content || !resourceViewUrl) {
    throw new Error(
      "Pill component requires content and/or resourceViewUrl props"
    );
  }

  return (
    <>
      <Link href={resourceViewUrl}>
        <div className="bg-blue-500 rounded w-fit m-1 p-1">
          <h1>{content}</h1>
        </div>
      </Link>
    </>
  );
}
