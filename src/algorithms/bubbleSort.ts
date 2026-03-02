import { SortState, SortGenerator, cloneState } from "./types";

export function* bubbleSort(initialState: SortState): SortGenerator {
  let state = cloneState(initialState);
  const n = state.array.length;

  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      // Reset states
      state.array.forEach((el) => {
        if (el.state !== "sorted") el.state = "default";
      });

      // Highlight comparing
      state.array[j].state = "comparing";
      state.array[j + 1].state = "comparing";
      state.comparisons++;
      yield cloneState(state);

      if (state.array[j].value > state.array[j + 1].value) {
        // Highlight swapping
        state.array[j].state = "swapping";
        state.array[j + 1].state = "swapping";
        yield cloneState(state);

        // Swap
        const temp = state.array[j];
        state.array[j] = state.array[j + 1];
        state.array[j + 1] = temp;
        state.swaps++;
        swapped = true;
        yield cloneState(state);
      }
    }
    // Mark as sorted
    state.array[n - i - 1].state = "sorted";
    yield cloneState(state);

    if (!swapped) {
      // Mark rest as sorted
      for (let k = 0; k < n - i - 1; k++) {
        state.array[k].state = "sorted";
      }
      yield cloneState(state);
      break;
    }
  }
}
