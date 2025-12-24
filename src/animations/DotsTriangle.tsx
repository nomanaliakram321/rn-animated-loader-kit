import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface DotsTriangleProps {
  color: string;
  size: number;
}

const DotsTriangle: React.FC<DotsTriangleProps> = ({ color, size }) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(animValue, {
        toValue: 3,
        duration: 2400,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [animValue]);

  const dotSize = size / 6;
  const radius = size / 3;

  // Triangle vertices
  const trianglePositions = [
    { x: 0, y: -radius }, // Top
    { x: radius * Math.cos(Math.PI / 6), y: radius * Math.sin(Math.PI / 6) }, // Bottom right
    { x: -radius * Math.cos(Math.PI / 6), y: radius * Math.sin(Math.PI / 6) }, // Bottom left
  ];

  const getDotAnimation = (index: number) => {
    // Calculate which position the dot should be at based on animation value
    const position = animValue.interpolate({
      inputRange: [index, index + 1, index + 2, index + 3],
      outputRange: [0, 1, 2, 0],
    });

    const translateX = position.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [
        trianglePositions[index % 3].x,
        trianglePositions[(index + 1) % 3].x,
        trianglePositions[(index + 2) % 3].x,
      ],
    });

    const translateY = position.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [
        trianglePositions[index % 3].y,
        trianglePositions[(index + 1) % 3].y,
        trianglePositions[(index + 2) % 3].y,
      ],
    });

    return { translateX, translateY };
  };

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {[0, 1, 2].map(index => {
        const { translateX, translateY } = getDotAnimation(index);
        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                width: dotSize,
                height: dotSize,
                backgroundColor: color,
                transform: [{ translateX }, { translateY }],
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    position: 'absolute',
    borderRadius: 9999,
  },
});

export default DotsTriangle;
