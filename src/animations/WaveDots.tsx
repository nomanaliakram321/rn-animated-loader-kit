import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface WaveDotsProps {
  color: string;
  size: number;
}

const WaveDots: React.FC<WaveDotsProps> = ({ color, size }) => {
  const animatedValues = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  useEffect(() => {
    const createAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(animValue, {
            toValue: 1,
            duration: 600,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const animations = [
      createAnimation(animatedValues[0], 0),
      createAnimation(animatedValues[1], 100),
      createAnimation(animatedValues[2], 200),
    ];

    Animated.parallel(animations).start();

    return () => {
      animations.forEach(anim => anim.stop());
    };
  }, [animatedValues]);

  const dotSize = size / 5;
  const translateY = size / 8;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {animatedValues.map((animValue, index) => {
        const translateYInterpolate = animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -translateY],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotSize,
                height: dotSize,
                backgroundColor: color,
                transform: [{ translateY: translateYInterpolate }],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dot: {
    borderRadius: 9999,
  },
});

export default WaveDots;
