import React from 'react';
import WaveDots from './animations/WaveDots';
import TwistingDots from './animations/TwistingDots';
import BouncingBall from './animations/BouncingBall';
import StaggeredDotsWave from './animations/StaggeredDotsWave';
import ThreeRotatingDots from './animations/ThreeRotatingDots';
import FourRotatingDots from './animations/FourRotatingDots';
import ProgressiveDots from './animations/ProgressiveDots';
import Flickr from './animations/Flickr';
import InkDrop from './animations/InkDrop';
import FallingDot from './animations/FallingDot';
import DiscreteCircle from './animations/DiscreteCircle';
import ThreeArchedCircle from './animations/ThreeArchedCircle';
import HexagonDots from './animations/HexagonDots';
import Beat from './animations/Beat';
import DotsTriangle from './animations/DotsTriangle';
import HalfTriangleDot from './animations/HalfTriangleDot';
import TwoRotatingArc from './animations/TwoRotatingArc';
import HorizontalRotatingDots from './animations/HorizontalRotatingDots';
import NewtonCradle from './animations/NewtonCradle';
import StretchedDots from './animations/StretchedDots';

export interface LoadingAnimationProps {
  color: string;
  size: number;
}

export interface TwoColorAnimationProps {
  leftDotColor: string;
  rightDotColor: string;
  size: number;
}

export interface DiscreteCircleProps {
  color: string;
  size: number;
  secondRingColor?: string;
  thirdRingColor?: string;
}

/**
 * LoadingAnimation - A collection of 20 beautiful loading animations for React Native
 *
 * Usage:
 * ```tsx
 * import LoadingAnimation from 'rn-animated-loader-kit';
 *
 * // Single color animation
 * <LoadingAnimation.WaveDots color="#fff" size={100} />
 *
 * // Two color animation
 * <LoadingAnimation.TwistingDots
 *   leftDotColor="#1A1A3F"
 *   rightDotColor="#EA3799"
 *   size={100}
 * />
 * ```
 */
const LoadingAnimation = {
  /**
   * Three dots go up and down giving a wave effect.
   * Required color is applied to all dots.
   */
  WaveDots: (props: LoadingAnimationProps) => <WaveDots {...props} />,

  /**
   * A dot falls down then completes a circle then becomes a dot again.
   * Required color is applied to the ring and the dot.
   */
  InkDrop: (props: LoadingAnimationProps) => <InkDrop {...props} />,

  /**
   * Two disks rotate twisting.
   * Required leftDotColor is applied to the left disk.
   * Required rightDotColor is applied to the right disk.
   */
  TwistingDots: (props: TwoColorAnimationProps) => <TwistingDots {...props} />,

  /**
   * Three balls at each vertex of an equilateral triangle move to the center
   * while rotating and then again go back to original position.
   * Required color is applied to all balls.
   */
  ThreeRotatingDots: (props: LoadingAnimationProps) => (
    <ThreeRotatingDots {...props} />
  ),

  /**
   * Five dots expand one after another like a wave and then come back to original.
   * Required color is applied to all dots.
   */
  StaggeredDotsWave: (props: LoadingAnimationProps) => (
    <StaggeredDotsWave {...props} />
  ),

  /**
   * Four dots shrink to the center and expand while rotating 315 degrees.
   * Required color is applied to all four dots.
   */
  FourRotatingDots: (props: LoadingAnimationProps) => (
    <FourRotatingDots {...props} />
  ),

  /**
   * A ball falls inside a ring when face up and falls when face down.
   * Required color is applied to the ring and dot.
   */
  FallingDot: (props: LoadingAnimationProps) => <FallingDot {...props} />,

  /**
   * Four dots in a row where the leftmost scales down and a new dot emerges from the right.
   * Required color is applied to all four dots.
   */
  ProgressiveDots: (props: LoadingAnimationProps) => (
    <ProgressiveDots {...props} />
  ),

  /**
   * A dot becomes a full ring and also has discrete following rings.
   * Required color is applied to the circular rings.
   */
  DiscreteCircle: (props: DiscreteCircleProps) => <DiscreteCircle {...props} />,

  /**
   * Three arcs at 60 degrees shrink to a dot while rotating and come back to initial.
   * Required color is applied to all three arcs.
   */
  ThreeArchedCircle: (props: LoadingAnimationProps) => (
    <ThreeArchedCircle {...props} />
  ),

  /**
   * A ball falls from top and bounces back.
   * Required color is applied to the ball.
   */
  BouncingBall: (props: LoadingAnimationProps) => <BouncingBall {...props} />,

  /**
   * Similar to Flickr loading animation. Two disks swap position and come back to initial.
   * Required leftDotColor is applied to the left disk.
   * Required rightDotColor is applied to the right disk.
   */
  Flickr: (props: TwoColorAnimationProps) => <Flickr {...props} />,

  /**
   * Six dots in each vertex of a hexagon emerge one by one then shrink to disappear while rotating.
   * Required color is applied to all dots.
   */
  HexagonDots: (props: LoadingAnimationProps) => <HexagonDots {...props} />,

  /**
   * One ring emerges from the center and scales up until it touches the outer ring.
   * Then the outer ring expands a bit then comes back to normal.
   * Required color is applied to both rings.
   */
  Beat: (props: LoadingAnimationProps) => <Beat {...props} />,

  /**
   * Two arcs placed 180 degrees apart from each other. While rotating, they shrink to dots.
   * Required color is applied to both arcs.
   */
  TwoRotatingArc: (props: LoadingAnimationProps) => (
    <TwoRotatingArc {...props} />
  ),

  /**
   * Three dots rotate in a horizontal plane.
   * Required color is applied to all three dots.
   */
  HorizontalRotatingDots: (props: LoadingAnimationProps) => (
    <HorizontalRotatingDots {...props} />
  ),

  /**
   * Four balls swing and give Newton's cradle animation.
   * Required color is applied to all four balls.
   */
  NewtonCradle: (props: LoadingAnimationProps) => <NewtonCradle {...props} />,

  /**
   * Five dots stretch up and shrink. Then stretch down and shrink.
   * Required color is applied to all dots.
   */
  StretchedDots: (props: LoadingAnimationProps) => <StretchedDots {...props} />,

  /**
   * An equilateral triangle has two sides and a dot in the empty side. The dot
   * moves and those two sides also change position.
   * Required color is applied to two sides and the dot.
   */
  HalfTriangleDot: (props: LoadingAnimationProps) => (
    <HalfTriangleDot {...props} />
  ),

  /**
   * Three dots in each vertex of an equilateral triangle expand towards the side
   * then move to the next vertex.
   * Required color is applied to all dots.
   */
  DotsTriangle: (props: LoadingAnimationProps) => <DotsTriangle {...props} />,
};

export default LoadingAnimation;

// Export individual components
export {
  WaveDots,
  InkDrop,
  TwistingDots,
  ThreeRotatingDots,
  StaggeredDotsWave,
  FourRotatingDots,
  FallingDot,
  ProgressiveDots,
  DiscreteCircle,
  ThreeArchedCircle,
  BouncingBall,
  Flickr,
  HexagonDots,
  Beat,
  TwoRotatingArc,
  HorizontalRotatingDots,
  NewtonCradle,
  StretchedDots,
  HalfTriangleDot,
  DotsTriangle,
};
