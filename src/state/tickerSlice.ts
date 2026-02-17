import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Ticker } from '../domain/models/Ticker';

interface State {
  buffer: Record<string, Ticker>;
  live: Record<string, Ticker>;
}

const initialState: State = {
  buffer: {},
  live: {},
};

const tickerSlice = createSlice({
  name: 'ticker',
  initialState,
  reducers: {
    bufferUpdate(state, action: PayloadAction<Ticker>) {
      state.buffer[action.payload.symbol] = action.payload;
    },
    flush(state) {
      Object.values(state.buffer).forEach(t => {
        const prev = state.live[t.symbol];
        state.live[t.symbol] = {
          ...t,
          previousPrice: prev?.price ?? t.price,
        };
      });
      state.buffer = {};
    },
  },
});

export const { bufferUpdate, flush } = tickerSlice.actions;
export default tickerSlice.reducer;
