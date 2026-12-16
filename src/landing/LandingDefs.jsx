import React from 'react';

export default function LandingDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <symbol id="lp-logo" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M24 14.8c-3.2-2-7.2-2.6-11-1.8v19.2c3.8-.8 7.8-.2 11 1.8 3.2-2 7.2-2.6 11-1.8V13c-3.8-.8-7.8-.2-11 1.8z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M24 14.8v19.2" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M16.2 19.4c2.1-.2 4 .1 5.4 1M16.2 23.8c2.1-.2 4 .1 5.4 1M31.8 19.4c-2.1-.2-4 .1-5.4 1M31.8 23.8c-2.1-.2-4 .1-5.4 1"
            stroke="currentColor"
            strokeWidth=".8"
            opacity=".65"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="lp-arrow" viewBox="0 0 24 24">
          <path d="M4 12h15" />
          <path d="M13 6l6 6-6 6" />
        </symbol>
        <symbol id="lp-arrow-down" viewBox="0 0 24 24">
          <path d="M12 4v15" />
          <path d="M6 13l6 6 6-6" />
        </symbol>
        <symbol id="lp-check" viewBox="0 0 24 24">
          <path d="m5 12.5 4.2 4.2L19 7" />
        </symbol>
        <symbol id="lp-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </symbol>
        <symbol id="lp-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6 6 18" />
        </symbol>
        <symbol id="lp-analysis" viewBox="0 0 24 24">
          <path d="M6 3.5h8l4.5 4.5v12.5H6z" />
          <path d="M14 3.5V8h4.5" />
          <path d="M9 12h7M9 15.5h7M9 18.5h4" />
        </symbol>
        <symbol id="lp-word" viewBox="0 0 24 24">
          <path d="M5.5 3.5h13v17h-13z" />
          <path d="M8.3 8.5l1.7 7 2-5.2 2 5.2 1.7-7" />
        </symbol>
        <symbol id="lp-editions" viewBox="0 0 24 24">
          <path d="M4 6.5h4v12H4zM9 5h4v14H9zM14 7h4.2v11.5H14z" />
          <path d="M5.6 9.2h.8M10.6 8h.8M15.6 10h.8" />
        </symbol>
        <symbol id="lp-layout" viewBox="0 0 24 24">
          <rect x="4" y="3.5" width="16" height="17" rx="1" />
          <path d="M4 8h16M10.5 8v12.5" />
        </symbol>
        <symbol id="lp-validation" viewBox="0 0 24 24">
          <path d="M12 3.2 5.4 6v5c0 4.2 2.8 7.7 6.6 9 3.8-1.3 6.6-4.8 6.6-9V6z" />
          <path d="m8.7 12.2 2.2 2.2 4.4-4.5" />
        </symbol>
        <symbol id="lp-privacy" viewBox="0 0 24 24">
          <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
          <path d="M12 14.5v2.5" />
        </symbol>
        <symbol id="lp-leafbranch" viewBox="0 0 120 120">
          <path
            d="M60 118C62 88 69 54 93 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M62 98C44 96 30 84 24 68 42 70 56 80 62 98Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
          <path d="M64 86C82 82 96 70 102 52 84 56 70 68 64 86Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
          <path d="M67 72C51 68 39 57 34 42 50 46 62 56 67 72Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
          <path d="M72 58C88 52 99 40 103 24 88 30 76 42 72 58Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
          <path d="M76 46C63 41 54 31 50 18 64 23 73 33 76 46Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
          <path d="M82 34C82 22 86 11 96 4 98 18 92 28 82 34Z" fill="currentColor" opacity=".28" stroke="currentColor" strokeWidth=".9" />
        </symbol>
        <symbol id="lp-fleuron" viewBox="0 0 160 32">
          <path d="M4 16h52M104 16h52" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M80 3c2.6 8 6.6 11.4 14 13-7.4 1.6-11.4 5-14 13-2.6-8-6.6-11.4-14-13 7.4-1.6 11.4-5 14-13z" fill="currentColor" />
          <circle cx="54" cy="16" r="1.6" fill="currentColor" />
          <circle cx="106" cy="16" r="1.6" fill="currentColor" />
        </symbol>
        <symbol id="lp-sparkle" viewBox="0 0 24 24">
          <path d="M12 1.5c.7 6.1 4.4 9.8 10.5 10.5-6.1.7-9.8 4.4-10.5 10.5C11.3 16.4 7.6 12.7 1.5 12 7.6 11.3 11.3 7.6 12 1.5z" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}
