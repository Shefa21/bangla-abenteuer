"use client";

import { useEffect } from "react";
import { startInstall } from "@/lib/install";

export function InstallSupport() {
  useEffect(startInstall, []);
  return null;
}
