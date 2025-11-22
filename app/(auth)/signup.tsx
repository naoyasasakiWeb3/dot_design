import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { Link, router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { PixelButton } from '@/components/ui/PixelButton';
import { RetroCard } from '@/components/ui/RetroCard';

export default function SignupScreen() {
    const handleSignup = () => {
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>NEW PLAYER</Text>

                <RetroCard style={styles.card}>
                    <Text style={styles.label}>EMAIL</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="MAIL@EXAMPLE.COM"
                        placeholderTextColor="#666"
                    />

                    <Text style={styles.label}>USERNAME</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="PLAYER 1"
                        placeholderTextColor="#666"
                    />

                    <Text style={styles.label}>PASSWORD</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="******"
                        placeholderTextColor="#666"
                        secureTextEntry
                    />

                    <View style={styles.buttonContainer}>
                        <PixelButton title="REGISTER" onPress={handleSignup} />
                    </View>
                </RetroCard>

                <Link href="/(auth)/login" asChild>
                    <PixelButton
                        title="BACK TO LOGIN"
                        variant="secondary"
                        onPress={() => { }}
                        style={{ marginTop: 20 }}
                    />
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.retro.background,
        justifyContent: 'center',
        padding: 20,
    },
    content: {
        maxWidth: 400,
        width: '100%',
        alignSelf: 'center',
    },
    title: {
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.retro.secondary,
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 40,
        textShadowColor: Colors.retro.shadow,
        textShadowOffset: { width: 4, height: 4 },
        textShadowRadius: 0,
    },
    card: {
        marginBottom: 20,
    },
    label: {
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.retro.text,
        fontSize: 12,
        marginBottom: 8,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#fff',
        fontFamily: 'PressStart2P_400Regular',
        padding: 12,
        fontSize: 12,
        borderWidth: 2,
        borderColor: Colors.retro.border,
    },
    buttonContainer: {
        marginTop: 24,
    },
});
