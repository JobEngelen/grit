"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  PiArrowLeftLight,
  PiCalendarBlankLight,
  PiEnvelopeSimpleLight,
  PiMapPinLight,
  PiNotePencilLight,
  PiPaperPlaneTiltLight,
  PiPhoneLight,
  PiUserLight,
  PiXLight,
} from "react-icons/pi";
import { useEnquiry } from "./EnquiryContext";
import { site, specialityGroups } from "../site";

const timings = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Later"];

const noop = () => () => {};

function useToday() {
  return useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}`;
    },
    () => "",
  );
}

export default function EnquiryDrawer() {
  const { open, setOpen } = useEnquiry();
  const [received, setReceived] = useState(false);
  const today = useToday();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setReceived(true);
  }

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-ink/15 transition-opacity duration-400 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Enquiry form"
        className="fixed top-0 right-0 z-50 flex h-dvh text-docket-ink transition-transform duration-400 ease-out [--panel:min(560px,calc(100vw-var(--tab-width)))]"
        style={{ transform: open ? "translateX(0)" : "translateX(var(--panel))" }}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="enquiry-panel"
          className="paper-texture flex w-(--tab-width) shrink-0 cursor-pointer flex-col items-center justify-center gap-3 border-l border-docket-ink/30 hover:brightness-[0.97]"
        >
          {open ? (
            <PiXLight className="size-4" aria-hidden />
          ) : (
            <PiArrowLeftLight className="size-4" aria-hidden />
          )}
          <span className="label rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">
            {open ? "Close" : "Start your project"}
          </span>
        </button>

        <div
          id="enquiry-panel"
          inert={!open}
          className="paper-texture relative flex h-full w-(--panel) flex-col border-l border-docket-ink/15"
        >
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col font-mono text-sm">
            <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-5 pb-8 md:px-8">
              <div className="flex justify-around">
                <span className="block size-5 rounded-full border border-docket-ink/25 bg-paper shadow-[inset_0_1px_2px_rgba(43,33,24,0.15)]" />
                <span className="block size-5 rounded-full border border-docket-ink/25 bg-paper shadow-[inset_0_1px_2px_rgba(43,33,24,0.15)]" />
              </div>
              <div className="mt-4 border-t border-dashed border-docket-ink/40" />

              <div className="mt-7 grid grid-cols-[1fr_6.5rem] border-b border-docket-ink sm:grid-cols-[1fr_8.5rem]">
                <div className="flex h-16 flex-col justify-end gap-0.5 border-r border-docket-ink pb-2 text-xs tracking-[0.08em] sm:h-20">
                  <span>ENGELEN</span>
                  <span>STONEMASONRY &amp; AQUASCAPES</span>
                </div>
                <div className="flex items-center justify-end text-2xl">
                  001
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_8.5rem]">
                <div className="sm:border-r sm:border-docket-ink">
                  <Field label="Name" name="name" icon={<PiUserLight className="size-4" aria-hidden />} required />
                  <Field label="Phone" name="phone" type="tel" icon={<PiPhoneLight className="size-4" aria-hidden />} />
                  <Field label="Email" name="email" type="email" icon={<PiEnvelopeSimpleLight className="size-4" aria-hidden />} required />
                  <Field label="Address" name="address" icon={<PiMapPinLight className="size-4" aria-hidden />} />
                </div>
                <div className="grid grid-cols-2 border-b border-docket-ink py-2 sm:block sm:border-b-0 sm:py-0 sm:pl-2.5">
                  <div>
                    <p className="label inline-flex items-center gap-1 pt-1 text-xs sm:pt-2">
                      <PiCalendarBlankLight className="size-3.5" aria-hidden />
                      <span>Date</span>
                    </p>
                    <p className="pt-1 text-sm sm:text-right">{today}</p>
                  </div>
                  <div className="border-l border-docket-ink pl-3 sm:mt-3 sm:border-t sm:border-l-0 sm:pl-0">
                    <p className="label pt-1 text-xs sm:pt-2">
                      Pieces
                    </p>
                    <p className="pt-1 text-sm sm:text-center">1</p>
                  </div>
                </div>
              </div>

              <p className="label mt-6 text-xs">Project type</p>
              {specialityGroups.map((group) => (
                <fieldset key={group.id} className="mt-3">
                  <legend className="text-base italic">{group.title}</legend>
                  <div className="mt-1.5 grid grid-cols-1 border-t border-l border-docket-ink sm:grid-cols-2">
                    {group.items
                      .filter((item) => !item.extra)
                      .map((item) => (
                        <label
                          key={item.title}
                          className="flex cursor-pointer items-center gap-2.5 border-r border-b border-docket-ink px-2.5 py-2"
                        >
                          <input
                            type="checkbox"
                            name="type"
                            value={item.title}
                            className="size-3.5 shrink-0 accent-docket-ink"
                          />
                          <span className="text-xs uppercase">{item.title}</span>
                        </label>
                      ))}
                  </div>
                </fieldset>
              ))}

              <p className="label mt-6 text-xs">Timing</p>
              <div className="mt-1.5 grid grid-cols-2 border-t border-l border-docket-ink sm:grid-cols-4">
                {timings.map((t) => (
                  <label
                    key={t}
                    className="flex cursor-pointer items-center justify-center gap-2 border-r border-b border-docket-ink px-1.5 py-2 text-center has-checked:bg-docket-ink has-checked:text-docket"
                  >
                    <input type="radio" name="timing" value={t} className="sr-only" />
                    <span className="text-xs uppercase">{t}</span>
                  </label>
                ))}
              </div>

              <label className="mt-6 block">
                <span className="label inline-flex items-center gap-1.5 text-xs">
                  <PiNotePencilLight className="size-4" aria-hidden />
                  <span>Description</span>
                </span>
                <textarea
                  name="description"
                  rows={6}
                  className="lined mt-1.5 block w-full resize-none bg-transparent text-base outline-none"
                />
              </label>

              <div className="mt-8 grid grid-cols-1 gap-1 border-y border-docket-ink py-2 text-xs uppercase tracking-[0.06em] sm:grid-cols-2 sm:gap-0">
                <span>Engelen: Enquiry</span>
                <span className="sm:border-l sm:border-docket-ink sm:pl-2.5">{site.email || site.phone}</span>
              </div>
            </div>

            <div className="paper-texture flex shrink-0 items-center justify-between gap-4 border-t border-docket-ink/40 px-6 py-4 md:px-8">
              <p className="max-w-[16rem] text-xs leading-relaxed text-docket-ink/75">
                We reply within two working days.
              </p>
              <button
                type="submit"
                disabled={received}
                className="label inline-flex cursor-pointer items-center gap-2 border border-docket-ink px-5 py-2.5 text-xs hover:bg-docket-ink hover:text-docket disabled:cursor-default disabled:opacity-40"
              >
                <PiPaperPlaneTiltLight className="size-4" aria-hidden />
                <span>Submit</span>
              </button>
            </div>
          </form>

          {received && (
            <div
              role="status"
              className="pointer-events-none absolute right-8 bottom-24 -rotate-12 animate-[stamp_0.35s_ease-out] border-4 border-double border-brand/80 px-6 py-3 text-center font-mono text-brand/80 mix-blend-multiply"
            >
              <p className="text-3xl tracking-[0.2em]">RECEIVED</p>
              <p className="mt-1 text-xs tracking-[0.15em]">{today}</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  icon,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  icon?: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="grid grid-cols-[6rem_1fr] items-center border-b border-docket-ink sm:grid-cols-[7.25rem_1fr]">
      <span className="label inline-flex items-center gap-2 py-2.5 text-xs">
        {icon}
        <span>
          {label}
          {required && " *"}
        </span>
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="min-w-0 bg-transparent py-2.5 pr-2 text-base outline-none placeholder:text-docket-ink/40 focus:bg-docket-ink/5"
      />
    </label>
  );
}
