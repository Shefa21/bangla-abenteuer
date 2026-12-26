"use client";

import { useEffect } from "react";
import { startAccount } from "@/lib/account";

/** Keeps the progress and the account in step while the app is open. */
export function AccountSync() {
  useEffect(startAccount, []);
  return null;
}
