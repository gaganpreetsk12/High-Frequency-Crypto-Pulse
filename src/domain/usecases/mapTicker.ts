import { Ticker } from '../models/Ticker';

export const mapTicker = (
  prev: Ticker | undefined,
  symbol: string,
  price: number,
): Ticker => {
  return {
    symbol,
    price,
    previousPrice: prev?.price ?? price,
    updatedAt: Date.now(),
  };
};
