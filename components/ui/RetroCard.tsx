import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/Colors';

interface RetroCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const RetroCard: React.FC<RetroCardProps> = ({ children, style }) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.inner}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.retro.surface,
        borderWidth: 4,
        borderColor: Colors.retro.border,
        padding: 4,
        shadowColor: Colors.retro.shadow,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    inner: {
        borderWidth: 2,
        borderColor: Colors.retro.background,
        padding: 16,
    },
});
