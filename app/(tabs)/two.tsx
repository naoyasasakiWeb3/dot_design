import { StyleSheet, View, Text, Image } from 'react-native';
import { Colors } from '@/constants/Colors';
import { RetroCard } from '@/components/ui/RetroCard';
import { PixelButton } from '@/components/ui/PixelButton';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const handleLogout = () => {
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PROFILE</Text>
      </View>

      <View style={styles.content}>
        <RetroCard style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder} />
          </View>
          <Text style={styles.username}>PLAYER 1</Text>
          <Text style={styles.level}>LEVEL 99</Text>
        </RetroCard>

        <View style={styles.statsContainer}>
          <RetroCard style={styles.statCard}>
            <Text style={styles.statLabel}>GAMES</Text>
            <Text style={styles.statValue}>42</Text>
          </RetroCard>
          <RetroCard style={styles.statCard}>
            <Text style={styles.statLabel}>WINS</Text>
            <Text style={styles.statValue}>30</Text>
          </RetroCard>
        </View>

        <View style={styles.menuContainer}>
          <PixelButton title="EDIT PROFILE" onPress={() => { }} variant="secondary" />
          <PixelButton title="SETTINGS" onPress={() => { }} variant="secondary" />
          <PixelButton title="LOGOUT" onPress={handleLogout} variant="accent" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.retro.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: Colors.retro.surface,
    borderBottomWidth: 4,
    borderBottomColor: Colors.retro.border,
  },
  headerTitle: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.blue,
    fontSize: 24,
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    backgroundColor: Colors.retro.surface,
    borderWidth: 4,
    borderColor: Colors.retro.border,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: Colors.retro.primary,
  },
  username: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.text,
    fontSize: 16,
    marginBottom: 8,
  },
  level: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.secondary,
    fontSize: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 0.48,
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.text,
    fontSize: 10,
    marginBottom: 8,
  },
  statValue: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.yellow,
    fontSize: 20,
  },
  menuContainer: {
    gap: 12,
  },
});
