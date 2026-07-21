// Small line icons for each job in the career section.
const PATHS = {
  pulse: <path d="M4 14 h5 l3 -8 l4 16 l3 -8 h5" />,
  cup: (
    <>
      <path d="M6 9 h12 v5 a6 6 0 0 1 -12 0 z" />
      <path d="M18 10 h2.5 a2.5 2.5 0 0 1 0 5 H19" />
      <path d="M8 4 c -1 1.5 1 2.5 0 4 M12 4 c -1 1.5 1 2.5 0 4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12 h16 M12 4 c 3.5 3 3.5 13 0 16 M12 4 c -3.5 3 -3.5 13 0 16" />
    </>
  ),
  cap: (
    <>
      <path d="M2 9 l10 -4 l10 4 l-10 4 z" />
      <path d="M6 11 v5 c 0 1.6 12 1.6 12 0 v-5" />
    </>
  ),
}

export default function RoleIcon({ name }) {
  return (
    <svg
      className="role-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] || PATHS.pulse}
    </svg>
  )
}
