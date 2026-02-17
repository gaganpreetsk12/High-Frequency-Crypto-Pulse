import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { FlashList } from '@shopify/flash-list';

import { AppDispatch } from '../../app/store';
import { BinanceSocket } from '../../infrastructure/websocket/BinanceSocket';
import { bufferUpdate, flush } from '../../state/tickerSlice';
import { mapTicker } from '../../domain/usecases/mapTicker';
import { Ticker } from '../../domain/models/Ticker';
import { TickerCard } from '../components/TickerCard';
import { selectTickersArray } from '../../state/selectors/tickerSelectors';

const SYMBOLS: string[] = [
  'btcusdt',
  'ethusdt',
  'bnbusdt',
  'solusdt',
  'adausdt',
  'xrpusdt',
  'dogeusdt',
  'dotusdt',
  'maticusdt',
  'ltcusdt',
];

export const MarketScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const tickers = useSelector(selectTickersArray);

  useEffect(() => {
    const socket = new BinanceSocket(SYMBOLS, (data: any) => {
      if (!data?.s || !data?.c) return;

      const ticker = mapTicker(undefined, data.s.toLowerCase(), Number(data.c));

      dispatch(bufferUpdate(ticker));
    });

    const interval = setInterval(() => {
      dispatch(flush());
    }, 1000);

    return () => {
      socket.disconnect();
      clearInterval(interval);
    };
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>CryptoPulse</Text>
        <Text style={styles.headerSubtitle}>Live market data</Text>
      </View>

      <FlashList<Ticker>
        {...({
          data: tickers,
          estimatedItemSize: 84,
          keyExtractor: (item: Ticker) => item.symbol,
          contentContainerStyle: styles.listContent,
          ItemSeparatorComponent: () => <View style={styles.separator} />,
          renderItem: ({ item }: { item: Ticker }) => (
            <View style={styles.cardWrapper}>
              <TickerCard
                symbol={item.symbol}
                price={item.price}
                previousPrice={item.previousPrice}
              />
            </View>
          ),
        } as any)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0F14',
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#1F2937',
    backgroundColor: '#0B0F14',
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#9CA3AF',
  },

  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  cardWrapper: {
    borderRadius: 14,
    backgroundColor: '#111827',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },

  separator: {
    height: 10,
  },
});
