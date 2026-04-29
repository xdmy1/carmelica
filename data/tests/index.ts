import type { Test } from "./types";
import { TEST1 } from "./test1";
import { TEST2 } from "./test2";
import { TEST3 } from "./test3";
import { TEST4 } from "./test4";
import { TEST5 } from "./test5";

export const TESTS: Test[] = [TEST1, TEST2, TEST3, TEST4, TEST5];

export function getTest(id: string) {
  return TESTS.find((t) => t.id === id);
}
