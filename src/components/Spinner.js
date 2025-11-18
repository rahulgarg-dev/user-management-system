import React from "react";

/**
 * Spinner - small loading indicator shown while API requests are in progress.
 * Simple text spinner to keep code minimal; you can replace with animated spinner if needed.
 */
export default function Spinner() {
  return (
    <div className="spinner" role="status" aria-live="polite">
      Loading...
    </div>
  );
}