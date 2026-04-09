import React from "react";

export default function LoadingMessage({ bgColor }) {
  if (!bgColor) {
    bgColor = "bg-gray-900";
  }
  const [dots, setDots] = React.useState("");

  React.useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main
      className={`w-full flex items-center justify-center ${bgColor} px-6 py-6`}
      style={{ minHeight: "80px" }}
    >
      <div className="flex justify-center w-full">
        <h1 className="text-center text-2xl font-bold tracking-tight text-white">
          Loading{dots}
        </h1>
      </div>
    </main>
  );
}
