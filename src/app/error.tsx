"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#f4f4ef] text-[#1e2124] flex flex-col items-center justify-center px-5 text-center gap-5">
      <h2 className="heading-display text-4xl sm:text-5xl font-bold">
        Something went wrong
      </h2>
      <p className="text-sm text-[#4d5051] max-w-md">
        {error.message || "An unexpected error occurred while loading the page."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rn-blue-btn"
      >
        <span className="rn-bar" />
        <span>Try Again</span>
      </button>
    </div>
  );
}

