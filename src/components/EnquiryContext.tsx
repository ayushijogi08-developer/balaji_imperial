"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { projects } from "@/lib/projects";

export type EnquiryMode = "visit" | "brochure" | "callback" | "general";

export interface EnquiryModalOptions {
  project?: string;
  mode?: EnquiryMode;
}

interface EnquiryContextType {
  isOpen: boolean;
  options: EnquiryModalOptions;
  openEnquiryModal: (options?: EnquiryModalOptions) => void;
  closeEnquiryModal: () => void;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<EnquiryModalOptions>({
    project: projects[0]?.name || "Imperial Heights",
    mode: "visit",
  });

  const openEnquiryModal = (newOptions?: EnquiryModalOptions) => {
    setOptions({
      project: newOptions?.project || options.project || projects[0]?.name,
      mode: newOptions?.mode || "visit",
    });
    setIsOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsOpen(false);
  };

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        options,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
