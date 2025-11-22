import { StyleSheet, FlatList, View, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import { RetroCard } from '@/components/ui/RetroCard';
import { PixelButton } from '@/components/ui/PixelButton';

const MOCK_GAMES = [
  { id: '1', title: 'SPACE INVADERS', score: 'HIGH SCORE: 9999' },
  { id: '2', title: 'PAC-MAN', score: 'HIGH SCORE: 8888' },
  { id: '3', title: 'DONKEY KONG', score: 'HIGH SCORE: 7777' },
  { id: '4', title: 'GALAGA', score: 'HIGH SCORE: 6666' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ARCADE</Text>
      </View>

      <FlatList
        data={MOCK_GAMES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <RetroCard style={styles.card}>
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.gameTitle}>{item.title}</Text>
                <Text style={styles.gameScore}>{item.score}</Text>
              </View>
              <PixelButton
                title="PLAY"
                onPress={() => { }}
                style={styles.playButton}
                textStyle={{ fontSize: 10 }}
              />
            </View>
          </RetroCard>
        )}
      />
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
    marginBottom: 20,
  },
  headerTitle: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.yellow,
    fontSize: 24,
    textAlign: 'center',
  },
  list: {
    padding: 20,
  },
  card: {
    marginBottom: 20,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gameTitle: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.primary,
    fontSize: 14,
    marginBottom: 8,
  },
  gameScore: {
    fontFamily: 'PressStart2P_400Regular',
    color: Colors.retro.text,
    fontSize: 10,
  },
  playButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 0,
  },
});
