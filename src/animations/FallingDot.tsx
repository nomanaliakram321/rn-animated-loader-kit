import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface FallingDotProps {
  color: string;
  size: number;
}

const FallingDot: React.FC<FallingDotProps> = ({ color, size }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fallAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(animValue, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1600,
        useNativeDriver: true,
      })
    );

    Animated.parallel([fallAnimation, rotateAnimation]).start();

    return () => {
      fallAnimation.stop();
      rotateAnimation.stop();
    };
  }, [animValue, rotateAnim]);

  const dotSize = size / 5;
  const ringRadius = size / 2.5;
  const fallDistance = size / 3;

  const translateY = animValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [-fallDistance, fallDistance, -fallDistance],
  });

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.ring,
          {
            width: ringRadius * 2,
            height: ringRadius * 2,
            borderRadius: ringRadius,
            borderWidth: size / 20,
            borderColor: color,
            transform: [{ rotate }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            backgroundColor: color,
            transform: [{ translateY }],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ring: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  dot: {
    borderRadius: 9999,
  },
});

export default FallingDot;
