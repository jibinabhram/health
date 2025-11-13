// components/Common/DropdownMenu.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { styles } from '../../styles/AppStyles';

const DropdownMenu = ({ options, selectedValue, onSelect, label, iconName, style }) => {
  const selectedOption = options.find(opt => opt.value === selectedValue);
  const [open, setOpen] = useState(false);

  return (
    <View style={[{ flex: 1 }, style]}>
      <TouchableOpacity style={styles.dropdownBtn} onPress={() => setOpen(true)}>
        {iconName ? <Feather name={iconName} size={16} style={{ marginRight: 8 }} /> : null}
        <Text style={{ flex: 1 }}>{label}: {selectedOption?.label || 'Select Option'}</Text>
        <Feather name="chevron-down" size={16} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade">
        <TouchableOpacity style={styles.modalBackdrop} onPress={() => setOpen(false)} activeOpacity={1} />
        <View style={styles.modalCenteredContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.dropdownItem, item.value === selectedValue ? styles.dropdownItemSelected : null]}
                  onPress={() => {
                    onSelect(item.value);
                    setOpen(false);
                  }}
                >
                  <Text style={item.value === selectedValue ? styles.dropdownItemTextSelected : styles.dropdownItemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DropdownMenu;