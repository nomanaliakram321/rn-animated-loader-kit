import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface HorizontalRotatingDotsProps {
  color: string;
  size: number;
}

const HorizontalRotatingDots: React.FC<HorizontalRotatingDotsProps> = ({
  color,
  size,
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [rotateAnim]);

  const dotSize = size / 6;
  const spacing = size / 5;

  // Create perspective rotation effect
  const getRotateY = (position: number) => {
    return rotateAnim.interpolate({
      inputRange: [0, 0.25, 0.5, 0.75, 1],
      outputRange: [
        position === -1 ? '0deg' : position === 0 ? '90deg' : '180deg',
        position === -1 ? '90deg' : position === 0 ? '180deg' : '270deg',
        position === -1 ? '180deg' : position === 0 ? '270deg' : '360deg',
        position === -1 ? '270deg' : position === 0 ? '360deg' : '450deg',
        position === -1 ? '360deg' : position === 0 ? '450deg' : '540deg',
      ],
    });
  };

  const getScale = (position: number) => {
    return rotateAnim.interpolate({
      inputRange: [0, 0.25, 0.5, 0.75, 1],
      outputRange:
        position === -1
          ? [1, 0.3, 1, 0.3, 1]
          : position === 0
          ? [0.3, 1, 0.3, 1, 0.3]
          : [1, 0.3, 1, 0.3, 1],
    });
  };

  const positions = [-1, 0, 1]; // left, center, right

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={styles.dotsRow}>
        {positions.map((pos, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotSize,
                height: dotSize,
                backgroundColor: color,
                marginHorizontal: spacing / 2,
                transform: [
                  { rotateY: getRotateY(pos) },
                  { scale: getScale(pos) },
                ],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    borderRadius: 9999,
  },
});

export default HorizontalRotatingDots;
