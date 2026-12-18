const paths = {
  Urban:
    "M3 14h14M4 14V8h4v6M10 14V6h6v8M6 8V6M13 6V4",
  Nature: "M12 21V9M8 13c0-4 4-7 4-7s4 3 4 7M7 21h10",
  RePlastic: "M7 8H4l2-3M17 16h3l-2 3M6 8a6 6 0 0 1 10-2l1 1M18 16a6 6 0 0 1-10 2l-1-1",
  Golf: "M6 20V4l10 4-10 4",
  Details: "M5 7h10l4 4v8H5V7zM15 7v4h4",
  Signage: "M5 6h14v4H5zM7 10v8M12 10v8M17 10v8",
  Construction: "M4 18V10l8-5 8 5v8H4zM10 18v-5h4v5",
  Furniture: "M4 12h16v4H4zM6 16v3M18 16v3M7 12V8h10v4",
  Equipment: "M8 4h8v6H8zM6 10h12v8H6zM9 18v2M15 18v2",
};

export function Mark({ name, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={paths[name] || paths.Details}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
