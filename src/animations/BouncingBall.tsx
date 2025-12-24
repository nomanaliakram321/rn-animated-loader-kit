import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';

interface BouncingBallProps {
  color: string;
  size: number;
}

const BouncingBall: React.FC<BouncingBallProps> = ({ color, size }) => {
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 600,
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [bounceAnim]);

  const ballSize = size / 4;
  const bounceHeight = size / 2;

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -bounceHeight],
  });

  const scaleX = bounceAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.2, 1],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.ball,
          {
            width: ballSize,
            height: ballSize,
            backgroundColor: color,
            transform: [{ translateY }, { scaleX }],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  ball: {
    borderRadius: 9999,
  },
});

export default BouncingBall;
