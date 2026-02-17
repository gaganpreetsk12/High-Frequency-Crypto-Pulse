import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';
import { Ticker } from '../../domain/models/Ticker';

const selectTickerMap = (state: RootState) => state.ticker.live;

export const selectTickersArray = createSelector(
  [selectTickerMap],
  (live): Ticker[] => Object.values(live),
);
