import { groupAlerts } from "./Lab";
test("keeps chained alerts together at the exact window boundary", () => {
  expect(groupAlerts([0, 20, 65, 125, 205], 60)).toEqual([1, 1, 1, 1, 2]);
});
test("recomputes incidents as the gap changes", () => {
  expect(groupAlerts([0, 20, 65, 125, 205], 10)).toEqual([1, 2, 3, 4, 5]);
  expect(groupAlerts([0, 20, 65, 125, 205], 80)).toEqual([1, 1, 1, 1, 1]);
});
