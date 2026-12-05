const iconPaths = {
  assessment: 'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M10 3h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM8.5 14.5l2.5 2.5 4.5-4.5',
  explanations: 'M20 12a2 2 0 0 1-2 2H9l-5 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2ZM8 7.5h8M8 10.5h5',
  planning: 'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10M13 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm5 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm-8 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z',
  followUp: 'M4 9h16M8 3v4m8-4v4M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM9 15l2 2 4-4',
  practitioner: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3.5 7a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Zm-2.75 4a2.75 2.75 0 0 1 5.5 0M14 10h4m-4 4h4',
};

export default function ClinicReasonIcon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <span aria-hidden="true" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCEAF7] bg-white text-[#234173]">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        <path d={iconPaths[name]} />
      </svg>
    </span>
  );
}
