"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { didComeFromProjects } from "@/components/ScrollToTop";

interface BackToProjectsLinkProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Navigates back to `/projects` via `router.back()` when the visitor arrived
 * from the Projects page, preserving their scroll position; otherwise behaves
 * as a normal link to `/projects`.
 */
export default function BackToProjectsLink({ className, children }: BackToProjectsLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (didComeFromProjects() && window.history.length > 1) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <Link href="/projects" onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
