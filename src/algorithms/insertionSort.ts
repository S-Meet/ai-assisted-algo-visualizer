import { SortState, SortGenerator, cloneState } from "./types";

export function* insertionSort(initialState: SortState): SortGenerator {
  let state = cloneState(initialState);
  const n = state.array.length;

  state.array[0].state = "sorted";
  yield cloneState(state);

  for (let i = 1; i < n; i++) {
    let key = state.array[i];
    let j = i - 1;

    state.array[i].state = "swapping";
    yield cloneState(state);

    while (j >= 0 && state.array[j].value > key.value) {
      state.comparisons++;
      state.array[j].state = "comparing";
      yield cloneState(state);

      state.array[j + 1] = state.array[j];
      state.swaps++;
      state.array[j + 1].state = "swapping";
      yield cloneState(state);

      state.array[j].state = "sorted";
      j = j - 1;
    }

    // If we didn't enter the loop or finished it, we still did a comparison
    if (j >= 0) {
      state.comparisons++;
      state.array[j].state = "comparing";
      yield cloneState(state);
      state.array[j].state = "sorted";
    }

    state.array[j + 1] = key;
    state.array[j + 1].state = "sorted";

    // Mark all up to i as sorted
    for (let k = 0; k <= i; k++) {
      state.array[k].state = "sorted";
    }
    yield cloneState(state);
  }
}
