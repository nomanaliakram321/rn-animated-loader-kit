import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface HexagonDotsProps {
  color: string;
  size: number;
}

const HexagonDots: React.FC<HexagonDotsProps> = ({ color, size }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const dotsScale = useRef(
    Array.from({ length: 6 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    );

    const dotAnimations = dotsScale.map((scale, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 100),
          Animated.timing(scale, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.delay((6 - index) * 100),
          Animated.timing(scale, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      )
    );

    Animated.parallel([rotateAnimation, ...dotAnimations]).start();

    return () => {
      rotateAnimation.stop();
      dotAnimations.forEach(anim => anim.stop());
    };
  }, [rotateAnim, dotsScale]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const dotSize = size / 8;
  const radius = size / 3;

  // Calculate hexagon vertices positions
  const hexagonPositions = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * 60 * Math.PI) / 180;
    return {
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle),
    };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.dotsContainer,
          {
            transform: [{ rotate }],
          },
        ]}
      >
        {hexagonPositions.map((pos, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotSize,
                height: dotSize,
                backgroundColor: color,
                left: pos.x,
                top: pos.y,
                transform: [{ scale: dotsScale[index] }],
              },
            ]}
          />
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsContainer: {
    position: 'relative',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    position: 'absolute',
    borderRadius: 9999,
  },
});

export default HexagonDots;
