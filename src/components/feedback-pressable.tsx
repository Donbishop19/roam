import { useState, type PropsWithChildren } from "react";
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";

export function FeedbackPressable({
  children,
  style,
  contentStyle,
  ...props
}: PropsWithChildren<
  Omit<PressableProps, "style"> & {
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
  }
>) {
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <Pressable
      {...props}
      onPressIn={(event) => {
        setPressed(true);
        props.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setPressed(false);
        props.onPressOut?.(event);
      }}
      style={style}
    >
      <Animated.View
        style={[
          {
            transform: [{ scale: pressed && !reducedMotion ? 0.97 : 1 }],
            opacity: pressed ? 0.84 : 1,
            transitionProperty: reducedMotion ? "opacity" : "transform, opacity",
            transitionDuration: "120ms",
            transitionTimingFunction: "ease-out",
          },
          contentStyle,
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}
