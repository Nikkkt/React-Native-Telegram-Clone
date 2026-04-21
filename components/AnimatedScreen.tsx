import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';
import { Animated } from 'react-native';

export default function AnimatedScreen({ children }: { children: React.ReactNode }) {
    // 1. Set starting values: fully transparent (0) and pushed down slightly (10px)
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(10)).current;

    // 2. useFocusEffect runs every time the user taps into this specific tab
    useFocusEffect(
        useCallback(() => {
            // Reset values instantly when screen comes into focus
            opacity.setValue(0);
            translateY.setValue(10);

            // Run the animations smoothly to their final states
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 250, // Fast and snappy
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();

            // We return a cleanup function (empty here, but good practice)
            return () => { };
        }, [])
    );

    return (
        <Animated.View style={{ flex: 1, opacity, transform: [{ translateY }] }}>
            {children}
        </Animated.View>
    );
}