import React from "react";
import AdSenseScript from "@/components/AdSenseScript";

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdSenseScript />
      {children}
    </>
  );
}
