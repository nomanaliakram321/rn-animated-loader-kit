import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface FlickrProps {
  leftDotColor: string;
  rightDotColor: string;
  size: number;
}

const Flickr: React.FC<FlickrProps> = ({
  leftDotColor,
  rightDotColor,
  size,
}) => {
  const leftDotAnim = useRef(new Animated.Value(0)).current;
  const rightDotAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spacing = size / 3;

    const leftAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(leftDotAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(leftDotAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    const rightAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(rightDotAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(rightDotAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.parallel([leftAnimation, rightAnimation]).start();

    return () => {
      leftAnimation.stop();
      rightAnimation.stop();
    };
  }, [leftDotAnim, rightDotAnim, size]);

  const dotSize = size / 4;
  const spacing = size / 3;

  const leftTranslateX = leftDotAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, spacing],
  });

  const rightTranslateX = rightDotAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -spacing],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            backgroundColor: leftDotColor,
            transform: [{ translateX: leftTranslateX }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            backgroundColor: rightDotColor,
            transform: [{ translateX: rightTranslateX }],
          },
        ]}
      />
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

export default Flickr;
