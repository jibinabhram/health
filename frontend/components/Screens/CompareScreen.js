import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

// Imports from the new file structure
import useResponsiveStyles from '../../hooks/useResponsiveStyles';
import SectionCard from '../Common/SectionCard';
import FilterPill from '../Common/FilterPill';
import DropdownMenu from '../Common/DropdownMenu';
import EventItem from '../Compare/EventItem';
import PlayerItem from '../Compare/PlayerItem';
import ComparisonGraph from '../Compare/ComparisonGraph';
import { styles } from '../../styles/AppStyles';
import { MOCK_SESSIONS, MOCK_PLAYERS, METRICS_OPTIONS, COMPARISON_MODES } from '../../constants/config';

const CompareScreen = () => {
  const { responsiveStyles } = useResponsiveStyles();
  const [sessions] = useState(MOCK_SESSIONS);
  const [players] = useState(MOCK_PLAYERS);
  const [comparisonMode, setComparisonMode] = useState('team');
  const [selectedSessions, setSelectedSessions] = useState([MOCK_SESSIONS[0].id]);
  const [selectedPlayers, setSelectedPlayers] = useState([MOCK_PLAYERS[0].id]);
  const [selectedMetric, setSelectedMetric] = useState(METRICS_OPTIONS[0].value);
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState([]);

  const metricLabel = useMemo(
    () => METRICS_OPTIONS.find(m => m.value === selectedMetric)?.label || 'Metric',
    [selectedMetric]
  );

  // --- Filter toggling logic ---
  const toggleSession = useCallback((id) => {
    if (comparisonMode === 'team') {
      setSelectedSessions(prev => (prev.includes(id) ? [] : [id]));
    } else {
      setSelectedSessions(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
    }
  }, [comparisonMode]);

  const togglePlayer = useCallback((id) => {
    if (comparisonMode === 'individual') {
      setSelectedPlayers(prev => (prev.includes(id) ? [] : [id]));
    } else {
      setSelectedPlayers(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
    }
  }, [comparisonMode]);

  const handleComparisonModeChange = (mode) => {
    setComparisonMode(mode);
    if (mode === 'team') {
      setSelectedSessions([MOCK_SESSIONS[0].id]);
      setSelectedPlayers(MOCK_PLAYERS.slice(0, 3).map(p => p.id));
    } else {
      setSelectedSessions(MOCK_SESSIONS.map(s => s.id));
      setSelectedPlayers([MOCK_PLAYERS[0].id]);
    }
  };

  // --- Data generation logic ---
  const generateMockData = useCallback(() => {
    const data = [];
    const baseValue = selectedMetric.includes('distance')
      ? 4000
      : selectedMetric.includes('speed')
      ? 8
      : selectedMetric.includes('hr_max')
      ? 180
      : 100;
    const randomFactor = () =>
      Math.round((Math.random() * 50 - 25) * (selectedMetric.includes('distance') ? 1 : 0.1));

    if (comparisonMode === 'team') {
      const sessionId = selectedSessions[0];
      if (!sessionId) return [];

      for (const playerId of selectedPlayers) {
        const player = players.find(p => p.id === playerId);
        if (player) {
          const value =
            baseValue + playerId * (selectedMetric.includes('distance') ? 100 : 1) + randomFactor();
          data.push({
            podId: player.id.toString(),
            name: player.name.split(' - ')[0],
            value: Math.max(0, value),
            sessionId,
          });
        }
      }
    } else {
      const playerId = selectedPlayers[0];
      if (!playerId) return [];

      const player = players.find(p => p.id === playerId);

      for (const sessionId of selectedSessions) {
        const session = sessions.find(s => s.id === sessionId);
        if (session) {
          const sessionIndex = sessions.findIndex(s => s.id === sessionId);
          const value = baseValue + sessionIndex * 200 + randomFactor();
          data.push({
            podId: playerId.toString(),
            name: session.name.split(' (')[0],
            value: Math.max(0, value),
            sessionId,
          });
        }
      }
    }

    return data;
  }, [comparisonMode, selectedSessions, selectedPlayers, selectedMetric, players, sessions]);

  const fetchComparisonData = useCallback(async () => {
    const isValidTeam = comparisonMode === 'team' && selectedSessions.length === 1 && selectedPlayers.length > 0;
    const isValidIndividual = comparisonMode === 'individual' && selectedPlayers.length === 1 && selectedSessions.length > 0;

    if (!isValidTeam && !isValidIndividual) {
      setChartData([]);
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      const data = generateMockData();
      setChartData(data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, [comparisonMode, selectedSessions, selectedPlayers, selectedMetric, generateMockData]);

  useEffect(() => {
    fetchComparisonData();
  }, [selectedMetric, selectedSessions, selectedPlayers, comparisonMode, fetchComparisonData]);

  return (
    <FlatList
      data={[{ key: 'content' }]} // dummy to use FlatList as a wrapper
      renderItem={() => (
        <View style={styles.screenContainerWide}>
          <Text style={styles.h1}>Compare Analytics</Text>
          <View style={responsiveStyles.compareContainer}>
            {/* LEFT side filters */}
            <View style={responsiveStyles.leftColumn}>
              <SectionCard title="Events/Match Dates">
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Feather name="calendar" size={12} style={{ marginRight: 6 }} />
                  <Text style={styles.smallMutedText}>
                    {comparisonMode === 'team'
                      ? 'Select ONE Match'
                      : 'Select one or more Matches'}
                  </Text>
                </View>
                <FlatList
                  data={sessions}
                  keyExtractor={item => item.id.toString()}
                  renderItem={({ item }) => (
                    <EventItem
                      session={item}
                      isSelected={selectedSessions.includes(item.id)}
                      onPress={toggleSession}
                      comparisonMode={comparisonMode}
                    />
                  )}
                />
              </SectionCard>

              <SectionCard title="Players/Pod IDs" style={{ marginTop: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Feather name="users" size={12} style={{ marginRight: 6 }} />
                  <Text style={styles.smallMutedText}>
                    {comparisonMode === 'individual'
                      ? 'Select ONE Player'
                      : `Selected: ${selectedPlayers.length} / ${players.length}`}
                  </Text>
                </View>
                <FlatList
                  data={players}
                  keyExtractor={item => item.id.toString()}
                  renderItem={({ item }) => (
                    <PlayerItem
                      player={item}
                      isSelected={selectedPlayers.includes(item.id)}
                      onPress={togglePlayer}
                      comparisonMode={comparisonMode}
                    />
                  )}
                />
              </SectionCard>
            </View>

            {/* RIGHT side analytics */}
            <View style={responsiveStyles.rightColumn}>
              <SectionCard title="Comparison Graph">
                <View style={styles.tabRow}>
                  {['Analysis'].map(tab => (
                    <FilterPill
                      key={tab}
                      label={tab}
                      selected={tab === 'Analysis'}
                      onPress={() => {}}
                    />
                  ))}
                </View>

                <View style={responsiveStyles.controlsRowResponsive}>
                  <DropdownMenu
                    label="Metric"
                    selectedValue={selectedMetric}
                    onSelect={setSelectedMetric}
                    options={METRICS_OPTIONS}
                    iconName="list"
                    style={responsiveStyles.dropdownMarginResponsive}
                  />

                  <DropdownMenu
                    label="Type"
                    selectedValue={comparisonMode}
                    onSelect={handleComparisonModeChange}
                    options={COMPARISON_MODES}
                    iconName={
                      COMPARISON_MODES.find(m => m.value === comparisonMode)?.icon || 'users'
                    }
                    style={{
                      ...responsiveStyles.dropdownMarginResponsive,
                      marginRight: responsiveStyles.isTabletOrAbove ? 8 : 0,
                    }}
                  />

                  <TouchableOpacity style={styles.iconButton}>
                    <Feather name="maximize" size={20} />
                  </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                  {comparisonMode === 'team' ? (
                    <Text style={styles.infoTextBold}>
                      Comparing {selectedPlayers.length} Player(s) for the{' '}
                      {sessions.find(s => s.id === selectedSessions[0])?.name || 'Selected Match'}.
                    </Text>
                  ) : (
                    <Text style={styles.infoTextBold}>
                      Comparing {players.find(p => p.id === selectedPlayers[0])?.name ||
                        'Selected Player'} across {selectedSessions.length} Match(es).
                    </Text>
                  )}
                </View>

                <View style={{ marginTop: 8 }}>
                  {loading ? (
                    <View style={styles.loadingArea}>
                      <ActivityIndicator size="large" color="#3b82f6" />
                    </View>
                  ) : (
                    <ComparisonGraph
                      chartData={chartData}
                      metricLabel={metricLabel}
                      comparisonMode={comparisonMode}
                    />
                  )}
                </View>
              </SectionCard>
            </View>
          </View>
        </View>
      )}
    />
  );
};

export default CompareScreen;
