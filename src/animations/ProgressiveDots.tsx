import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface ProgressiveDotsProps {
  color: string;
  size: number;
}

const ProgressiveDots: React.FC<ProgressiveDotsProps> = ({ color, size }) => {
  const animatedValues = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;

  const translateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const scaleAnimations = animatedValues.map((anim, index) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(index * 200),
          Animated.timing(anim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ])
      );
    });

    Animated.parallel(scaleAnimations).start();

    return () => {
      scaleAnimations.forEach(anim => anim.stop());
    };
  }, [animatedValues, translateAnim]);

  const dotSize = size / 6;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {animatedValues.map((animValue, index) => (
        <Animated.View
          key={index}
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              backgroundColor: color,
              transform: [{ scale: animValue }],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  dot: {
    borderRadius: 9999,
  },
});

export default ProgressiveDots;
