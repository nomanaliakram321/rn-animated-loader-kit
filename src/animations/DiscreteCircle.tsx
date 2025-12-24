import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface DiscreteCircleProps {
  color: string;
  size: number;
  secondRingColor?: string;
  thirdRingColor?: string;
}

const DiscreteCircle: React.FC<DiscreteCircleProps> = ({
  color,
  size,
  secondRingColor = '#00BCD4',
  thirdRingColor = '#FF9800',
}) => {
  const ring1Anim = useRef(new Animated.Value(0)).current;
  const ring2Anim = useRef(new Animated.Value(0)).current;
  const ring3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createRingAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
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
    };

    const animations = [
      createRingAnimation(ring1Anim, 0),
      createRingAnimation(ring2Anim, 300),
      createRingAnimation(ring3Anim, 600),
    ];

    Animated.parallel(animations).start();

    return () => {
      animations.forEach(anim => anim.stop());
    };
  }, [ring1Anim, ring2Anim, ring3Anim]);

  const maxRadius = size / 2;

  const createRingStyle = (animValue: Animated.Value, ringColor: string) => {
    const scale = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.1, 1],
    });

    const opacity = animValue.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.5, 0],
    });

    return {
      width: maxRadius * 2,
      height: maxRadius * 2,
      borderRadius: maxRadius,
      borderWidth: size / 15,
      borderColor: ringColor,
      transform: [{ scale }],
      opacity,
    };
  };

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[styles.ring, createRingStyle(ring1Anim, color)]}
      />
      <Animated.View
        style={[styles.ring, createRingStyle(ring2Anim, secondRingColor)]}
      />
      <Animated.View
        style={[styles.ring, createRingStyle(ring3Anim, thirdRingColor)]}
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

export default DiscreteCircle;
