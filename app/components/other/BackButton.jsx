import React from "react";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <div className=" m-2 p-6 flex flex-1 justify-start">
      <button
        onClick={(e) => {
          e.preventDefault();
          router.back();
        }}
        className="text-sm font-semibold leading-6 text-white"
      >
        <span aria-hidden="true">&larr;</span> Back
      </button>
    </div>
  );
}
