/**
 * Full-screen loader shown until the whole page, the day's picture included,
 * is ready. It's the brand mark (see src/components/site/mark.tsx) with the
 * planet rising into the frame and the star twinkling. Whether it shows is
 * decided in CSS (`.apod-loader` in globals.css) from the picture's
 * `data-ready` attribute, so it's on screen from the very first paint.
 */
export function ApodLoader() {
  return (
    <div className="apod-loader fixed inset-0 z-50 flex items-center justify-center bg-paper text-ink" role="status">
      <svg viewBox="0 0 32 32" width={56} height={56} fill="none" stroke="currentColor" aria-hidden="true">
        <defs>
          <clipPath id="apod-loader-frame">
            <rect x="4" y="4" width="24" height="24" />
          </clipPath>
        </defs>
        <rect x="3" y="3" width="26" height="26" strokeWidth="2" />
        <g clipPath="url(#apod-loader-frame)">
          <path className="apod-loader-planet" d="M12 29 A11 11 0 0 1 29 15 L29 29 Z" fill="currentColor" stroke="none" />
        </g>
        <circle className="apod-loader-star" cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>
      <span className="sr-only">Loading today&apos;s picture</span>
    </div>
  );
}
