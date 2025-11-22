import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { PixelButton } from '@/components/ui/PixelButton';

export default function LandingScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>RETRO GAME{'\n'}TEMPLATE</Text>
                <Text style={styles.subtitle}>PRESS START TO PLAY</Text>

                <Link href="/(auth)/login" asChild>
                    <PixelButton title="START" onPress={() => { }} />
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
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    title: {
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.retro.primary,
        fontSize: 32,
        textAlign: 'center',
        marginBottom: 20,
        textShadowColor: Colors.retro.shadow,
        textShadowOffset: { width: 4, height: 4 },
        textShadowRadius: 0,
        lineHeight: 40,
    },
    subtitle: {
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.retro.text,
        fontSize: 12,
        marginBottom: 60,
        opacity: 0.8,
    },
});
