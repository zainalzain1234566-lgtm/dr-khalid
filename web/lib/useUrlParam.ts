"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

// Reads ?name= in the browser, so the page itself can stay static (searchParams would make it dynamic).
export const useUrlParam = (name: string) =>
  useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get(name), () => null);
