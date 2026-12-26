import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names; when two of them fight, the last one wins. */
export const cn = (...names: ClassValue[]) => twMerge(clsx(names));
