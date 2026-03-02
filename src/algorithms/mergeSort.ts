import { SortState, SortGenerator, cloneState } from "./types";

export function* mergeSort(initialState: SortState): SortGenerator {
  let state = cloneState(initialState);

  function* merge(l: number, m: number, r: number): SortGenerator {
    const n1 = m - l + 1;
    const n2 = r - m;

    const L = new Array(n1);
    const R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = state.array[l + i];
    for (let j = 0; j < n2; j++) R[j] = state.array[m + 1 + j];

    let i = 0,
      j = 0,
      k = l;

    while (i < n1 && j < n2) {
      state.comparisons++;
      // Highlight comparing
      state.array[l + i].state = "comparing";
      state.array[m + 1 + j].state = "comparing";
      yield cloneState(state);

      if (L[i].value <= R[j].value) {
        state.array[k] = L[i];
        i++;
      } else {
        state.array[k] = R[j];
        j++;
      }
      state.swaps++;
      state.array[k].state = "swapping";
      yield cloneState(state);

      // Reset state
      state.array[k].state = "default";
      k++;
    }

    while (i < n1) {
      state.array[k] = L[i];
      state.swaps++;
      state.array[k].state = "swapping";
      yield cloneState(state);
      state.array[k].state = "default";
      i++;
      k++;
    }

    while (j < n2) {
      state.array[k] = R[j];
      state.swaps++;
      state.array[k].state = "swapping";
      yield cloneState(state);
      state.array[k].state = "default";
      j++;
      k++;
    }
  }

  function* sort(l: number, r: number): SortGenerator {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    yield* sort(l, m);
    yield* sort(m + 1, r);
    yield* merge(l, m, r);

    // Mark as sorted if it's the final merge
    if (l === 0 && r === state.array.length - 1) {
      for (let i = 0; i <= r; i++) {
        state.array[i].state = "sorted";
      }
      yield cloneState(state);
    }
  }

  yield* sort(0, state.array.length - 1);
}
