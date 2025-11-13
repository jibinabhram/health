// components/Common/SectionCard.js
import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../../styles/AppStyles';

const SectionCard = ({ title, children, style }) => (
  <View style={[styles.sectionCard, style]}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

export default SectionCard;