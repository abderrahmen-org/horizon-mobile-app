import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export function App() {
  return (
    <View style={styles.page}>
      <Text accessibilityRole="header" style={styles.title}>
        Horizon
      </Text>
      <Text style={styles.text}>The mobile app is running. There is nothing here yet.</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '600' },
  text: { marginTop: 8, fontSize: 17 },
});
