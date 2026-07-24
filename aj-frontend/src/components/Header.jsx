import { useEffect } from "react";
import { ChevronRight, Menu, Plane, X } from "lucide-react";

const navigation = [
  ["Flights", "#flights"],
  ["Destinations", "#destinations"],
  ["Why Akash Jaan", "#benefits"],
  ["Support", "#support"],
];

export default function Header({ isOpen, onToggle, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <>
      <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white"
          aria-label="Akash Jaan home"
        >
          <img
            src="/icon.png"
            alt="Akash Jaan"
            className="h-9 object-cover sm:h-14"
          />
          <img
            src="/trademark.png"
            alt="Akash Jaan"
            className="h-10 object-cover sm:h-16"
          />
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {navigation.map(([label, href], index) => (
            <a
              key={href}
              className={index === 0 ? "text-white" : ""}
              href={href}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <button className="text-sm font-semibold text-white">Sign in</button>
          <button className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900">
            Create account
          </button>
        </div>
        <button
          className="grid size-10 place-items-center rounded-xl border border-white/20 text-white md:hidden"
          onClick={onToggle}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation drawer"
            className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-[2px]"
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-sm flex-col bg-white shadow-2xl shadow-slate-950/40 animate-[drawer-in_240ms_ease-out]">
            <div
              className="flex items-center justify-between border-b border-slate-100 px-5 py-5"
              style={{ backgroundImage: "linear-gradient(to right, rgb(15, 23, 42), rgb(125 127 130))" }}
            >
              <a
                href="#top"
                onClick={onClose}
                className="flex items-center gap-2"
                aria-label="Akash Jaan home"
              >
                <img src="/icon.png" alt="" className="h-9 object-cover" />
                <img
                  src="/trademark.png"
                  alt="Akash Jaan"
                  className="h-10 object-cover"
                />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-700"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="px-5 py-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-slate-400">
                Explore Akash Jaan
              </p>
              <nav className="grid">
                {navigation.map(([label, href], index) => (
                  <a
                    key={href}
                    href={href}
                    onClick={onClose}
                    className="flex items-center justify-between border-b border-slate-100 py-4 text-base font-semibold text-slate-800"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-lg bg-sky-50 text-xs font-bold text-sky-700">
                        0{index + 1}
                      </span>
                      {label}
                    </span>
                    <ChevronRight size={18} className="text-slate-400" />
                  </a>
                ))}
              </nav>
            </div>
            <div className="mt-auto border-t border-slate-100 p-5">
              <div className="mb-4 flex items-center gap-3 rounded-2xl bg-sky-50 p-3 text-sm text-slate-600">
                <span className="grid size-9 place-items-center rounded-xl bg-sky-500 text-white">
                  <Plane size={17} />
                </span>
                <span>
                  <strong className="block text-slate-900">
                    Travel with confidence
                  </strong>
                  Secure and simple booking.
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-800">
                  Sign in
                </button>
                <button className="rounded-xl bg-slate-900 py-3 text-sm font-bold text-white">
                  Create account
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
