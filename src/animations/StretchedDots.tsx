import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface StretchedDotsProps {
  color: string;
  size: number;
}

const StretchedDots: React.FC<StretchedDotsProps> = ({ color, size }) => {
  const animatedValues = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;

  useEffect(() => {
    const createAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          // Stretch up
          Animated.timing(animValue, {
            toValue: 2,
            duration: 300,
            useNativeDriver: true,
          }),
          // Shrink back
          Animated.timing(animValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.delay(200),
          // Stretch down
          Animated.timing(animValue, {
            toValue: -2,
            duration: 300,
            useNativeDriver: true,
          }),
          // Shrink back
          Animated.timing(animValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const animations = animatedValues.map((anim, index) =>
      createAnimation(anim, index * 100)
    );

    Animated.parallel(animations).start();

    return () => {
      animations.forEach(anim => anim.stop());
    };
  }, [animatedValues]);

  const dotWidth = size / 10;
  const dotHeight = size / 8;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {animatedValues.map((animValue, index) => {
        const scaleY = animValue.interpolate({
          inputRange: [-2, 1, 2],
          outputRange: [2, 1, 2],
        });

        const translateY = animValue.interpolate({
          inputRange: [-2, 1, 2],
          outputRange: [dotHeight / 2, 0, -dotHeight / 2],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotWidth,
                height: dotHeight,
                backgroundColor: color,
                transform: [{ scaleY }, { translateY }],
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
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  dot: {
    borderRadius: 9999,
  },
});

export default StretchedDots;
