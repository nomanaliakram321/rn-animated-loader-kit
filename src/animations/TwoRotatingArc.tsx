import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface TwoRotatingArcProps {
  color: string;
  size: number;
}

const TwoRotatingArc: React.FC<TwoRotatingArcProps> = ({ color, size }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );

    const scaleAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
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

  const arcRadius = size / 2.5;
  const strokeWidth = size / 15;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.arcsContainer,
          {
            transform: [{ rotate }],
          },
        ]}
      >
        {/* First Arc */}
        <Animated.View
          style={[
            styles.arcWrapper,
            {
              transform: [{ scaleX: scaleAnim }, { scaleY: scaleAnim }],
            },
          ]}
        >
          <View
            style={[
              styles.arc,
              {
                width: arcRadius * 2,
                height: arcRadius * 2,
                borderRadius: arcRadius,
                borderWidth: strokeWidth,
                borderColor: color,
                borderBottomColor: 'transparent',
                borderLeftColor: 'transparent',
              },
            ]}
          />
        </Animated.View>

        {/* Second Arc (180 degrees opposite) */}
        <Animated.View
          style={[
            styles.arcWrapper,
            {
              transform: [
                { rotate: '180deg' },
                { scaleX: scaleAnim },
                { scaleY: scaleAnim },
              ],
            },
          ]}
        >
          <View
            style={[
              styles.arc,
              {
                width: arcRadius * 2,
                height: arcRadius * 2,
                borderRadius: arcRadius,
                borderWidth: strokeWidth,
                borderColor: color,
                borderBottomColor: 'transparent',
                borderLeftColor: 'transparent',
              },
            ]}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  arcsContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arcWrapper: {
    position: 'absolute',
  },
  arc: {
    backgroundColor: 'transparent',
  },
});

export default TwoRotatingArc;
