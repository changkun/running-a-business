// The colours this book gives fixed jobs, the same in every figure.
import { C } from "bookkit/figures/lib/theme.ts";

export const R = {
  cash: C.c1,   // money in hand
  gain: C.c6,   // what adds to profit or cash
  loss: C.c5,   // what takes from it, and a balance below zero
  other: C.c2,  // a second case set beside the first
  third: C.c3,
} as const;
