import { SortState, SortGenerator, cloneState } from "./types";

export function* quickSort(initialState: SortState): SortGenerator {
  let state = cloneState(initialState);

  function* partition(
    low: number,
    high: number,
  ): Generator<SortState, number, unknown> {
    const pivot = state.array[high];
    state.array[high].state = "swapping"; // Highlight pivot
    yield cloneState(state);

    let i = low - 1;

    for (let j = low; j <= high - 1; j++) {
      state.comparisons++;
      state.array[j].state = "comparing";
      yield cloneState(state);

      if (state.array[j].value < pivot.value) {
        i++;
        // Swap
        const temp = state.array[i];
        state.array[i] = state.array[j];
        state.array[j] = temp;
        state.swaps++;

        state.array[i].state = "swapping";
        state.array[j].state = "swapping";
        yield cloneState(state);

        state.array[i].state = "default";
        state.array[j].state = "default";
      } else {
        state.array[j].state = "default";
      }
    }

    // Swap pivot
    const temp = state.array[i + 1];
    state.array[i + 1] = state.array[high];
    state.array[high] = temp;
    state.swaps++;

    state.array[i + 1].state = "sorted"; // Pivot is now in correct place
    state.array[high].state = "default";
    yield cloneState(state);

    return i + 1;
  }

  function* sort(low: number, high: number): SortGenerator {
    if (low < high) {
      const pi = yield* partition(low, high);
      yield* sort(low, pi - 1);
      yield* sort(pi + 1, high);
    } else if (low === high) {
      state.array[low].state = "sorted";
      yield cloneState(state);
    }
  }

  yield* sort(0, state.array.length - 1);

  // Ensure all are marked sorted at the end
  for (let i = 0; i < state.array.length; i++) {
    state.array[i].state = "sorted";
  }
  yield cloneState(state);
}
