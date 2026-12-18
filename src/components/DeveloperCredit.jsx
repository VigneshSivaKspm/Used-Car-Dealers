import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="border-t border-white/15 pt-5 pb-2 text-center">
      <p className="text-sm sm:text-base font-semibold tracking-wide text-[#CBD6DF] whitespace-nowrap">
        <span>{BRAND.developerCredit.prefix} </span>
        <a
          href={BRAND.developerCredit.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55C6A3] rounded-xs"
        >
          {BRAND.developerCredit.name}
        </a>
      </p>
    </div>
  );
}
