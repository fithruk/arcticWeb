"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="mt-2 p-2 text-red-500">{error.message}</p>
      <button
        onClick={() => {
          console.log("reset()");
          reset();
        }}
        className="mt-4 rounded-md bg-black px-4 py-2 text-white cursor-pointer"
      >
        Try again
      </button>
    </div>
  );
}
