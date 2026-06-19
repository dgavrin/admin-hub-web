import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface SelectionState {
  selectedIds: string[];
}

const initialState: SelectionState = {
  selectedIds: [],
};

const selectionSlice = createSlice({
  name: 'selection',
  initialState,
  reducers: {
    clearSelection: (state) => {
      state.selectedIds = [];
    },
    toggleId: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const currentIndex = state.selectedIds.indexOf(id);
      if (currentIndex === -1) {
        state.selectedIds.push(id);
      } else {
        state.selectedIds.splice(currentIndex, 1);
      }
    },
    toggleAllIds: (state, action: PayloadAction<string[]>) => {
      const allIds = action.payload;
      const allSelected = allIds.every((id) => state.selectedIds.includes(id));
      state.selectedIds = allSelected ? [] : allIds;
    },
  },
});

export const { clearSelection, toggleId, toggleAllIds } =
  selectionSlice.actions;
export default selectionSlice.reducer;
