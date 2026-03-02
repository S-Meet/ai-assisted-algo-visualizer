import { SortState, SortGenerator, cloneState } from "./types";

export function* selectionSort(initialState: SortState): SortGenerator {
  let state = cloneState(initialState);
  const n = state.array.length;

  for (let i = 0; i < n; i++) {
    let minIdx = i;

    // Reset states
    state.array.forEach((el, idx) => {
      if (idx >= i) el.state = "default";
    });

    state.array[minIdx].state = "swapping"; // Highlight current min
    yield cloneState(state);

    for (let j = i + 1; j < n; j++) {
      // Highlight comparing
      state.array[j].state = "comparing";
      state.comparisons++;
      yield cloneState(state);

      if (state.array[j].value < state.array[minIdx].value) {
        state.array[minIdx].state = "default";
        minIdx = j;
        state.array[minIdx].state = "swapping";
        yield cloneState(state);
      } else {
        state.array[j].state = "default";
      }
    }

    if (minIdx !== i) {
      // Swap
      state.array[i].state = "swapping";
      yield cloneState(state);

      const temp = state.array[i];
      state.array[i] = state.array[minIdx];
      state.array[minIdx] = temp;
      state.swaps++;
      yield cloneState(state);
    }

    state.array[i].state = "sorted";
    yield cloneState(state);
  }
}
