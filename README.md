# RN Animated Loader Kit

A beautiful collection of loading animations for React Native. Smooth, customizable, and easy to use.

[![npm version](https://img.shields.io/npm/v/rn-animated-loader-kit.svg)](https://www.npmjs.com/package/rn-animated-loader-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

## Features

- 🎨 **20 Beautiful Animations** - A wide variety of loading animations to choose from
- ⚡ **Smooth Performance** - Uses native driver for optimal performance
- 🎯 **TypeScript Support** - Fully typed for better development experience
- 📦 **Lightweight** - No external dependencies except React Native
- 🎨 **Customizable** - Control colors and sizes easily
- 📱 **Cross-platform** - Works on both iOS and Android

## Installation

```bash
npm install rn-animated-loader-kit
```

or

```bash
yarn add rn-animated-loader-kit
```

## Usage

### Basic Usage

```tsx
import React from 'react';
import { View } from 'react-native';
import LoadingAnimation from 'rn-animated-loader-kit';

const App = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <LoadingAnimation.WaveDots color="#4A90E2" size={100} />
    </View>
  );
};

export default App;
```

### Using Named Imports

```tsx
import { WaveDots, TwistingDots } from 'rn-animated-loader-kit';

// Use the components
<WaveDots color="#4A90E2" size={100} />
<TwistingDots
  leftDotColor="#1A1A3F"
  rightDotColor="#EA3799"
  size={100}
/>
```

## Available Animations

### Single Color Animations

All animations accept `color` and `size` props:

#### WaveDots
Three dots moving in a wave pattern up and down.
```tsx
<LoadingAnimation.WaveDots color="#FFFFFF" size={100} />
```

#### BouncingBall
A ball that falls and bounces back up.
```tsx
<LoadingAnimation.BouncingBall color="#FFFFFF" size={100} />
```

#### StaggeredDotsWave
Five dots that expand one after another in a wave pattern.
```tsx
<LoadingAnimation.StaggeredDotsWave color="#FFFFFF" size={100} />
```

#### ThreeRotatingDots
Three dots positioned in a triangle that rotate and scale.
```tsx
<LoadingAnimation.ThreeRotatingDots color="#FFFFFF" size={100} />
```

#### FourRotatingDots
Four dots that shrink to center while rotating.
```tsx
<LoadingAnimation.FourRotatingDots color="#FFFFFF" size={100} />
```

#### ProgressiveDots
Four dots in a row that progressively scale down.
```tsx
<LoadingAnimation.ProgressiveDots color="#FFFFFF" size={100} />
```

#### InkDrop
A dot falls and expands into a circle.
```tsx
<LoadingAnimation.InkDrop color="#FFFFFF" size={100} />
```

#### FallingDot
A ball falls inside a rotating ring.
```tsx
<LoadingAnimation.FallingDot color="#FFFFFF" size={100} />
```

#### ThreeArchedCircle
Three arcs shrink while rotating.
```tsx
<LoadingAnimation.ThreeArchedCircle color="#FFFFFF" size={100} />
```

#### HexagonDots
Six dots appear at hexagon vertices while rotating.
```tsx
<LoadingAnimation.HexagonDots color="#FFFFFF" size={100} />
```

#### Beat
Inner ring expands to outer ring with pulse effect.
```tsx
<LoadingAnimation.Beat color="#FFFFFF" size={100} />
```

#### TwoRotatingArc
Two arcs rotate while shrinking to dots.
```tsx
<LoadingAnimation.TwoRotatingArc color="#FFFFFF" size={100} />
```

#### HorizontalRotatingDots
Three dots rotate in a horizontal plane.
```tsx
<LoadingAnimation.HorizontalRotatingDots color="#FFFFFF" size={100} />
```

#### NewtonCradle
Four balls swing like Newton's cradle.
```tsx
<LoadingAnimation.NewtonCradle color="#FFFFFF" size={200} />
```

#### StretchedDots
Five dots stretch up and down alternately.
```tsx
<LoadingAnimation.StretchedDots color="#FFFFFF" size={100} />
```

#### HalfTriangleDot
A dot moves along two sides of a rotating triangle.
```tsx
<LoadingAnimation.HalfTriangleDot color="#FFFFFF" size={100} />
```

#### DotsTriangle
Three dots move between triangle vertices.
```tsx
<LoadingAnimation.DotsTriangle color="#FFFFFF" size={100} />
```

### Multi-Color Animations

#### DiscreteCircle
Expanding rings with multiple colors (supports 3 colors).
```tsx
<LoadingAnimation.DiscreteCircle
  color="#FFFFFF"
  size={100}
  secondRingColor="#00BCD4"
  thirdRingColor="#FF9800"
/>
```

### Two Color Animations

These animations require `leftDotColor`, `rightDotColor`, and `size` props:

#### TwistingDots
Two dots that twist and rotate around each other.
```tsx
<LoadingAnimation.TwistingDots
  leftDotColor="#1A1A3F"
  rightDotColor="#EA3799"
  size={100}
/>
```

#### Flickr
Two dots that swap positions (inspired by Flickr's loading animation).
```tsx
<LoadingAnimation.Flickr
  leftDotColor="#0063DC"
  rightDotColor="#FF0084"
  size={100}
/>
```

## API Reference

### Props

#### Single Color Animation Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `color` | `string` | Yes | The color of the animation (supports hex, rgb, rgba) |
| `size` | `number` | Yes | The size of the animation container in pixels |

#### Two Color Animation Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `leftDotColor` | `string` | Yes | The color of the left dot |
| `rightDotColor` | `string` | Yes | The color of the right dot |
| `size` | `number` | Yes | The size of the animation container in pixels |

## Example Project

Check out the `example` folder for a complete working example with all animations.

To run the example:

```bash
cd example
npm install
npm run ios # or npm run android
```

## Performance

All animations use the native driver (`useNativeDriver: true`) for optimal performance. The animations run at 60fps on most devices.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Inspiration

This library is inspired by the excellent [loading_animation_widget](https://pub.dev/packages/loading_animation_widget) Flutter package.

## Support

If you like this package, please give it a ⭐️ on [GitHub](https://github.com/yourusername/rn-animated-loader-kit)!
