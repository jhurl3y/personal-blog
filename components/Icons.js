const paths = {
  northeast: "M5 19 19 5M6 5h13v13",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  moon: "M20.9 14.4A9.2 9.2 0 0 1 9.6 3.1a9.2 9.2 0 1 0 11.3 11.3Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  back: "M21 12H3m7-7-7 7 7 7",
};
export default function Icon({ name, size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
