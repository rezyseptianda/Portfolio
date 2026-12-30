"use client";

import type { ReactNode } from "react";
import { CvViewerProvider } from "@/components/ui/CvViewerModal";
import { IntroProvider } from "@/components/ui/IntroContext";
import { Preloader } from "@/components/ui/Preloader";

interface HomeClientShellProps {
  cvPath: string;
  cvFileName: string;
  ownerName: string;
  children: ReactNode;
}

export function HomeClientShell({
  cvPath,
  cvFileName,
  ownerName,
  children,
}: HomeClientShellProps) {
  return (
    <IntroProvider>
      <CvViewerProvider
        cvPath={cvPath}
        cvFileName={cvFileName}
        ownerName={ownerName}
      >
        <Preloader />
        {children}
      </CvViewerProvider>
    </IntroProvider>
  );
}
