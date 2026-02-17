import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

interface Props {
  symbol: string;
  price: number;
  previousPrice: number;
}

export const TickerCard: React.FC<Props> = ({
  symbol,
  price,
  previousPrice,
}) => {
  const bgColor = useSharedValue('#0B0F14');

  useEffect(() => {
    if (price > previousPrice) {
      bgColor.value = '#064E3B'; // green flash
    } else if (price < previousPrice) {
      bgColor.value = '#7F1D1D'; // red flash
    }

    bgColor.value = withTiming('#0B0F14', { duration: 600 });
  }, [price, previousPrice]);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: bgColor.value,
  }));

  const change = ((price - previousPrice) / previousPrice) * 100;
  const isUp = change >= 0;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {/* LEFT: SYMBOL + VOLUME */}
      <View style={styles.left}>
        <Text style={styles.symbol}>
          {symbol.toUpperCase().replace('USDT', '')}
          <Text style={styles.pair}> /USDT</Text>
        </Text>
        <Text style={styles.volume}>Vol 24h</Text>
      </View>

      {/* CENTER: PRICE */}
      <View style={styles.center}>
        <Text style={styles.price}>{price.toFixed(2)}</Text>
        <Text style={styles.usd}>${price.toFixed(2)}</Text>
      </View>

      {/* RIGHT: CHANGE */}
      <View
        style={[
          styles.changeBox,
          { backgroundColor: isUp ? '#10B981' : '#EF4444' },
        ]}
      >
        <Text style={styles.changeText}>
          {isUp ? '+' : ''}
          {change.toFixed(2)}%
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
  },

  left: {
    flex: 1.4,
  },

  symbol: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  pair: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },

  volume: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B7280',
  },

  center: {
    flex: 1,
    alignItems: 'flex-end',
  },

  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  usd: {
    marginTop: 4,
    fontSize: 12,
    color: '#9CA3AF',
  },

  changeBox: {
    marginLeft: 12,
    minWidth: 78,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },

  changeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});
