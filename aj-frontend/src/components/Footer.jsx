import { CircleUserRound } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 px-5 py-7 text-sm text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <span className="flex items-center gap-2 font-bold text-slate-800">
          <img
            src="/favicon.png"
            alt="Akash Jaan"
            className="h-10 object-cover"
          />
          <img
            src="/trademark2.png"
            alt="Akash Jaan"
            className="h-11 object-cover"
          />
        </span>
        <span>© 2026 Akash Jaan. Made for your next chapter.</span>
        <span className="flex items-center gap-1">
          <CircleUserRound size={16} /> Your journey starts here.
        </span>
      </div>
    </footer>
  );
}
