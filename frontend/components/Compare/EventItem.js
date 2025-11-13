// components/Compare/EventItem.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/AppStyles';

const EventItem = ({ session, isSelected, onPress, comparisonMode }) => {
  const isSingleSelect = comparisonMode === 'team';
  return (
    <TouchableOpacity style={styles.listRow} onPress={() => onPress(session.id)}>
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
      <Text style={styles.listRowText}>{session.name}</Text>
    </TouchableOpacity>
  );
};

export default EventItem;