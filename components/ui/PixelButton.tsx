import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';

interface PixelButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'accent';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    style,
    textStyle
}) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'secondary': return Colors.retro.secondary;
            case 'accent': return Colors.retro.accent;
            default: return Colors.retro.primary;
        }
    };

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: getBackgroundColor(),
                    transform: pressed ? [{ translateY: 4 }] : [{ translateY: 0 }],
                    shadowOpacity: pressed ? 0 : 1,
                },
                style
            ]}
        >
            <Text style={[styles.text, textStyle]}>{title}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderWidth: 4,
        borderColor: Colors.retro.border,
        shadowColor: Colors.retro.shadow,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8, // Space for shadow
    },
    text: {
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.retro.text,
        fontSize: 14,
        textTransform: 'uppercase',
    },
});
