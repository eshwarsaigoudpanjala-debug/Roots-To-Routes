const CREDITS = [
  { name: 'Eshwar Sai Goud', href: 'https://www.linkedin.com/in/eshwar17/' },
  { name: 'Nanditha', href: 'https://www.linkedin.com/in/nanditha18/' },
  { name: 'Manish Vardhan', href: 'https://www.linkedin.com/in/manish-vardhan/' },
];

export default function Credits({ className = '' }: { className?: string }) {
  return (
    <div className={`text-center text-xs font-semibold text-emerald-100/80 ${className}`}>
      <span className="mr-1 text-emerald-100/60">Implemented by</span>
      {CREDITS.map((person, index) => (
        <span key={person.href}>
          <a
            href={person.href}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-200 underline-offset-4 transition hover:text-white hover:underline"
          >
            {person.name}
          </a>
          {index < CREDITS.length - 1 ? <span className="mx-1 text-emerald-100/40">|</span> : null}
        </span>
      ))}
    </div>
  );
}



