import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface BeatProps {
  color: string;
  size: number;
}

const Beat: React.FC<BeatProps> = ({ color, size }) => {
  const innerRingAnim = useRef(new Animated.Value(0)).current;
  const outerRingAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const innerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(innerRingAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(innerRingAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    const outerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(outerRingAnim, {
          toValue: 1.2,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(outerRingAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.parallel([innerAnimation, outerAnimation]).start();

    return () => {
      innerAnimation.stop();
      outerAnimation.stop();
    };
  }, [innerRingAnim, outerRingAnim]);

  const strokeWidth = size / 15;
  const innerRadius = size / 4;
  const outerRadius = size / 2.5;

  const innerScale = innerRingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const innerOpacity = innerRingAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.5, 0],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Outer Ring */}
      <Animated.View
        style={[
          styles.ring,
          {
            width: outerRadius * 2,
            height: outerRadius * 2,
            borderRadius: outerRadius,
            borderWidth: strokeWidth,
            borderColor: color,
            transform: [{ scale: outerRingAnim }],
          },
        ]}
      />
      {/* Inner Expanding Ring */}
      <Animated.View
        style={[
          styles.ring,
          {
            width: innerRadius * 2,
            height: innerRadius * 2,
            borderRadius: innerRadius,
            borderWidth: strokeWidth,
            borderColor: color,
            transform: [{ scale: innerScale }],
            opacity: innerOpacity,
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
});

export default Beat;
