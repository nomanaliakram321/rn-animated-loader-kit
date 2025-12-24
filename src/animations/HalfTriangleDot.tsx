import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface HalfTriangleDotProps {
  color: string;
  size: number;
}

const HalfTriangleDot: React.FC<HalfTriangleDotProps> = ({ color, size }) => {
  const animValue = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const moveAnimation = Animated.loop(
      Animated.timing(animValue, {
        toValue: 3,
        duration: 2400,
        useNativeDriver: true,
      })
    );

    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2400,
        useNativeDriver: true,
      })
    );

    Animated.parallel([moveAnimation, rotateAnimation]).start();

    return () => {
      moveAnimation.stop();
      rotateAnimation.stop();
    };
  }, [animValue, rotateAnim]);

  const dotSize = size / 8;
  const radius = size / 3;

  // Triangle vertices (equilateral triangle)
  const height = radius * Math.sqrt(3);

  const trianglePoints = [
    { x: 0, y: -height / 2 }, // Top
    { x: -radius, y: height / 2 }, // Bottom left
    { x: radius, y: height / 2 }, // Bottom right
  ];

  const dotTranslateX = animValue.interpolate({
    inputRange: [0, 1, 2, 3],
    outputRange: [
      trianglePoints[0].x,
      trianglePoints[1].x,
      trianglePoints[2].x,
      trianglePoints[0].x,
    ],
  });

  const dotTranslateY = animValue.interpolate({
    inputRange: [0, 1, 2, 3],
    outputRange: [
      trianglePoints[0].y,
      trianglePoints[1].y,
      trianglePoints[2].y,
      trianglePoints[0].y,
    ],
  });

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const lineWidth = radius * 2;
  const lineHeight = size / 20;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Triangle lines container - rotates */}
      <Animated.View
        style={[
          styles.triangleContainer,
          {
            transform: [{ rotate }],
          },
        ]}
      >
        {/* Bottom line */}
        <View
          style={[
            styles.line,
            {
              width: lineWidth,
              height: lineHeight,
              backgroundColor: color,
              bottom: 0,
            },
          ]}
        />
        {/* Left line */}
        <View
          style={[
            styles.line,
            {
              width: lineWidth,
              height: lineHeight,
              backgroundColor: color,
              left: -radius / 2,
              bottom: height / 4,
              transform: [{ rotate: '60deg' }],
            },
          ]}
        />
      </Animated.View>

      {/* Moving dot */}
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            backgroundColor: color,
            transform: [{ translateX: dotTranslateX }, { translateY: dotTranslateY }],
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
  triangleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    position: 'absolute',
    borderRadius: 9999,
  },
  dot: {
    position: 'absolute',
    borderRadius: 9999,
  },
});

export default HalfTriangleDot;
