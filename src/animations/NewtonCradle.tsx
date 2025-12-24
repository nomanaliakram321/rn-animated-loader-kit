import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface NewtonCradleProps {
  color: string;
  size: number;
}

const NewtonCradle: React.FC<NewtonCradleProps> = ({ color, size }) => {
  const leftSwingAnim = useRef(new Animated.Value(0)).current;
  const rightSwingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const leftAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(leftSwingAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(leftSwingAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.delay(1000),
      ])
    );

    const rightAnimation = Animated.loop(
      Animated.sequence([
        Animated.delay(1000),
        Animated.timing(rightSwingAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(rightSwingAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.parallel([leftAnimation, rightAnimation]).start();

    return () => {
      leftAnimation.stop();
      rightAnimation.stop();
    };
  }, [leftSwingAnim, rightSwingAnim]);

  const ballSize = size / 6;
  const spacing = ballSize * 1.1;
  const swingAngle = 25;

  const leftRotate = leftSwingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', `${swingAngle}deg`],
  });

  const rightRotate = rightSwingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', `-${swingAngle}deg`],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={styles.ballsContainer}>
        {/* Left swinging ball */}
        <Animated.View
          style={[
            styles.ballWrapper,
            {
              transform: [{ rotate: leftRotate }],
              transformOrigin: 'top center',
            },
          ]}
        >
          <View
            style={[
              styles.ball,
              {
                width: ballSize,
                height: ballSize,
                backgroundColor: color,
              },
            ]}
          />
        </Animated.View>

        {/* Two middle static balls */}
        <View style={styles.ballWrapper}>
          <View
            style={[
              styles.ball,
              {
                width: ballSize,
                height: ballSize,
                backgroundColor: color,
              },
            ]}
          />
        </View>

        <View style={styles.ballWrapper}>
          <View
            style={[
              styles.ball,
              {
                width: ballSize,
                height: ballSize,
                backgroundColor: color,
              },
            ]}
          />
        </View>

        {/* Right swinging ball */}
        <Animated.View
          style={[
            styles.ballWrapper,
            {
              transform: [{ rotate: rightRotate }],
              transformOrigin: 'top center',
            },
          ]}
        >
          <View
            style={[
              styles.ball,
              {
                width: ballSize,
                height: ballSize,
                backgroundColor: color,
              },
            ]}
          />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ballsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  ballWrapper: {
    height: '60%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  ball: {
    borderRadius: 9999,
  },
});

export default NewtonCradle;
