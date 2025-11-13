// components/Compare/PlayerItem.js
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from '../../styles/AppStyles';

const PlayerItem = ({ player, isSelected, onPress, comparisonMode }) => {
  const isSingleSelect = comparisonMode === 'individual';
  return (
    <TouchableOpacity style={styles.listRow} onPress={() => onPress(player.id)}>
      <View style={styles.selectionBoxWrap}>
        {isSingleSelect ? (
          <View style={[styles.radioOuter, isSelected ? styles.radioOuterSelected : null]}>
            {isSelected && <View style={styles.radioInner} />}
          </View>
        ) : (
          <View style={[styles.checkbox, isSelected ? styles.checkboxSelected : null]}>
            {isSelected && <Text style={styles.checkboxTick}>✓</Text>}
          </View>
        )}
      </View>

      <Image source={{ uri: player.avatar }} style={styles.playerAvatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.playerName}>{player.name}</Text>
        <Text style={styles.playerPosition}>{player.position}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default PlayerItem;