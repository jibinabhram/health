// components/Common/FilterPill.js
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/AppStyles';

const FilterPill = ({ label, selected, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.filterPill, selected ? styles.filterPillSelected : null]}
  >
    <Text style={[styles.filterPillText, selected ? styles.filterPillTextSelected : null]}>{label}</Text>
  </TouchableOpacity>
);

export default FilterPill;