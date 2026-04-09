import React from "react";

export default function NotPermittedPage({ model, action }) {
  if (!model || !action) {
    throw new Error(
      "NotPermittedPage component requires model and action props."
    );
  }

  return (
    <>
      <div className="bg-black h-screen w-screen  flex">
        <h1 className="font-thin text-6xl text-blue-500 place-self-center w-screen text-center">
          Sorry, You are not permitted to {action} {model}s.
        </h1>
      </div>
    </>
  );
}
