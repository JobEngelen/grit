"use client";

import { createContext, useContext, useMemo, useState } from "react";

type EnquiryState = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const EnquiryContext = createContext<EnquiryState | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

export function EnquireButton({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const { setOpen } = useEnquiry();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={`cursor-pointer text-left ${className ?? ""}`}
      style={style}
    >
      {children}
    </button>
  );
}
