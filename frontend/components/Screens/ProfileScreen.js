import React from 'react';
import { SafeAreaView, ScrollView, View, Text } from 'react-native';
import { styles } from '../../styles/AppStyles';
import { MOCK_PLAYERS } from '../../constants/config';

const ProfileScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.screenContainer}>
        <Text style={styles.h1}>Player & Pod Profiles</Text>
        <Text style={styles.paragraph}>
          This screen allows mapping physical players to Pod IDs (1, 2, 3, 4, etc.) and managing
          their details. The current app uses the Pod ID as the primary identifier in analytics.
        </Text>

        <View style={[styles.cardLarge, { marginTop: 16 }]}>
          <Text style={styles.h2}>Current Pod IDs and Players</Text>
          <View style={{ marginTop: 12 }}>
            {MOCK_PLAYERS.map(p => (
              <View key={p.id} style={styles.profileRow}>
                <Text style={{ fontWeight: '700', width: 60, color: '#2563eb' }}>ID {p.id}:</Text>
                <Text style={{ color: '#374151' }}>
                  {p.name} ({p.position})
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
