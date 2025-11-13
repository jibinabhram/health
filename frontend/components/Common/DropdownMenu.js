// components/Common/DropdownMenu.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, Pressable } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { styles } from '../../styles/AppStyles';

const DropdownMenu = ({ options, selectedValue, onSelect, label, iconName, style }) => {
  const selectedOption = options.find(opt => opt.value === selectedValue);
  const [open, setOpen] = useState(false);

  const handleSelect = (value) => {
    onSelect(value);
    setOpen(false);
  };

  return (
    <View style={[{ flex: 1 }, style]}>
      {/* Dropdown Button */}
      <TouchableOpacity
        style={styles.dropdownBtn}
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label} dropdown`}
      >
        {iconName ? (
          <Feather name={iconName} size={16} style={{ marginRight: 8 }} />
        ) : null}
        <Text style={{ flex: 1 }}>
          {label}: {selectedOption?.label || 'Select Option'}
        </Text>
        <Feather
          name="chevron-down"
          size={16}
          style={{
            transform: [{ rotate: open ? '180deg' : '0deg' }],
          }}
        />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setOpen(false)}
          accessibilityLabel="Close dropdown"
        />

        <View style={styles.modalCenteredContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    item.value === selectedValue ? styles.dropdownItemSelected : null,
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text
                    style={
                      item.value === selectedValue
                        ? styles.dropdownItemTextSelected
                        : styles.dropdownItemText
                    }
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DropdownMenu;
