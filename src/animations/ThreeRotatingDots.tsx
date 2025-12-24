import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface ThreeRotatingDotsProps {
  color: string;
  size: number;
}

const ThreeRotatingDots: React.FC<ThreeRotatingDotsProps> = ({
  color,
  size,
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2400,
        useNativeDriver: true,
      })
    );

    const scaleAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.3,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.parallel([rotateAnimation, scaleAnimation]).start();

    return () => {
      rotateAnimation.stop();
      scaleAnimation.stop();
    };
  }, [rotateAnim, scaleAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const dotSize = size / 5;
  const radius = size / 3;

  // Calculate positions for equilateral triangle
  const positions = [
    { x: 0, y: -radius }, // Top
    { x: radius * Math.cos(Math.PI / 6), y: radius * Math.sin(Math.PI / 6) }, // Bottom right
    { x: -radius * Math.cos(Math.PI / 6), y: radius * Math.sin(Math.PI / 6) }, // Bottom left
  ];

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
        {positions.map((pos, index) => (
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
                transform: [{ scale: scaleAnim }],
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

export default ThreeRotatingDots;
