import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface InkDropProps {
  color: string;
  size: number;
}

const InkDrop: React.FC<InkDropProps> = ({ color, size }) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(animValue, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [animValue]);

  const dotSize = size / 8;
  const maxRadius = size / 2;

  // Dot falls down
  const dotTranslateY = animValue.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [-size / 3, 0, 0],
  });

  const dotOpacity = animValue.interpolate({
    inputRange: [0, 0.3, 0.4, 1],
    outputRange: [1, 1, 0, 0],
  });

  // Circle expands
  const circleScale = animValue.interpolate({
    inputRange: [0, 0.3, 0.4, 1],
    outputRange: [0, 0, 0.2, 1],
  });

  const circleOpacity = animValue.interpolate({
    inputRange: [0, 0.3, 0.8, 1],
    outputRange: [0, 0, 1, 0],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Expanding Circle */}
      <Animated.View
        style={[
          styles.circle,
          {
            width: maxRadius * 2,
            height: maxRadius * 2,
            borderRadius: maxRadius,
            borderWidth: size / 20,
            borderColor: color,
            transform: [{ scale: circleScale }],
            opacity: circleOpacity,
          },
        ]}
      />
      {/* Falling Dot */}
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            backgroundColor: color,
            transform: [{ translateY: dotTranslateY }],
            opacity: dotOpacity,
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
  circle: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  dot: {
    position: 'absolute',
    borderRadius: 9999,
  },
});

export default InkDrop;
