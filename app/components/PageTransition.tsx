"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const FADE_MS = 240;

type TransitionValue = {
  leaving: boolean;
  navigate: (href: string) => void;
};

const PageTransitionContext = createContext<TransitionValue>({
  leaving: false,
  navigate: () => {},
});

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [leavingFrom, setLeavingFrom] = useState<string | null>(null);
  const leaving = leavingFrom === pathname;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) return;
      if (timerRef.current) clearTimeout(timerRef.current);
      setLeavingFrom(pathname);
      timerRef.current = setTimeout(() => {
        router.push(href);
      }, FADE_MS);
    },
    [pathname, router],
  );

  return (
    <PageTransitionContext value={{ leaving, navigate }}>
      {children}
    </PageTransitionContext>
  );
}

export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { leaving } = useContext(PageTransitionContext);
  return (
    <div
      className={`transition-opacity duration-250 ease-out ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      {children}
    </div>
  );
}

export function TransitionLink({
  href,
  onClick,
  ...props
}: React.ComponentProps<typeof Link>) {
  const { navigate } = useContext(PageTransitionContext);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      typeof href !== "string" ||
      !href.startsWith("/")
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
