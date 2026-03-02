export interface ArrayElement {
  value: number;
  state: "default" | "comparing" | "swapping" | "sorted";
}

export interface SortState {
  array: ArrayElement[];
  comparisons: number;
  swaps: number;
}

export type SortGenerator = Generator<SortState, void, unknown>;

export function createInitialState(arr: number[]): SortState {
  return {
    array: arr.map((value) => ({ value, state: "default" })),
    comparisons: 0,
    swaps: 0,
  };
}

export function cloneState(state: SortState): SortState {
  return {
    array: state.array.map((el) => ({ ...el })),
    comparisons: state.comparisons,
    swaps: state.swaps,
  };
}
