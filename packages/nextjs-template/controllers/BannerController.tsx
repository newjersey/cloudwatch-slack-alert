/**
 * Owns whether the banner guidance is expanded.
 */

"use client";

import { useState } from "react";
import { Banner } from "@/components/Banner";

/** Owns whether the banner guidance is expanded. */
export const BannerController = () => {
  const [isOpen, setIsOpen] = useState(false);

  return <Banner isOpen={isOpen} onToggle={() => setIsOpen((open) => !open)} />;
};
