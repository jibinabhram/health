// components/Common/UI.js
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import useResponsiveStyles from '../../hooks/useResponsiveStyles';
import { styles } from '../../styles/AppStyles';
import { NAV_ITEMS } from '../../constants/config';

// --- NavItem ---
const NavItem = ({ label, page, current, onNavigate }) => (
  <TouchableOpacity
    style={[
      styles.navItem,
      current === page ? styles.navItemActive : null,
    ]}
    onPress={() => onNavigate(page)}
  >
    <Text style={[styles.navItemText, current === page ? styles.navItemTextActive : null]}>{label}</Text>
  </TouchableOpacity>
);

// --- Header ---
export const Header = ({ onMenuPress }) => {
  const { responsiveStyles } = useResponsiveStyles();
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress} style={styles.headerIconBtn}>
        <Feather name="list" size={22} color="#374151" />
      </TouchableOpacity>

      <View style={styles.brand}>
        <Text style={styles.brandText}>H10</Text>
      </View>

      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.createBtn}>
          <Text style={styles.createBtnText}>Create +</Text>
        </TouchableOpacity>

        <View style={styles.profileWrap}>
          <Image
            source={{ uri: 'https://placehold.co/40x40/007bff/ffffff?text=SJ' }}
            style={styles.profileImg}
          />
          <View style={responsiveStyles.headerProfileTextWrap}>
            <Text style={styles.profileName}>Steve John</Text>
            <Text style={styles.profileRole}>Senior Coach</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// --- DrawerContent ---
export const DrawerContent = ({ currentPage, onNavigate, onClose }) => (
  <View style={styles.drawerOverlay}>
    <TouchableOpacity style={styles.drawerBackdrop} onPress={onClose} activeOpacity={1} />
    <View style={styles.drawer}>
      <TouchableOpacity onPress={onClose} style={styles.drawerClose}>
        <Text style={styles.drawerCloseText}>×</Text>
      </TouchableOpacity>
      <Text style={styles.drawerTitle}>Navigation</Text>
      {NAV_ITEMS.map(item => (
        <NavItem
          key={item.page}
          label={item.label}
          page={item.page}
          current={currentPage}
          onNavigate={onNavigate}
        />
      ))}
    </View>
  </View>
);