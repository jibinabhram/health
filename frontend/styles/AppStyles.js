// styles/AppStyles.js
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // --- Global Layout & Root ---
  appRoot: { flex: 1, backgroundColor: '#f3f4f6' },
  mainContent: { flex: 1 }, // Added mainContent to ensure content fills remaining space

  // --- Header Styles ---
  header: { height: 64, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6', paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerIconBtn: { padding: 8 },
  brand: { backgroundColor: '#2563eb', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10 },
  brandText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  createBtn: { backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginRight: 12 },
  createBtnText: { color: '#fff', fontWeight: '700' },
  profileWrap: { flexDirection: 'row', alignItems: 'center' },
  profileImg: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: '#e5e7eb' },
  profileTextWrap: { marginLeft: 8, display: 'none' }, // Overridden by responsive hook
  profileName: { fontSize: 14, fontWeight: '700', color: '#111827' },
  profileRole: { fontSize: 12, color: '#6b7280' },

  // --- Screen & Typography ---
  screenContainer: { padding: 16 },
  screenContainerWide: { padding: 16, paddingBottom: 40 },
  h1: { fontSize: 26, fontWeight: '800', color: '#111827', marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: '700', color: '#374151', marginBottom: 10 },
  paragraph: { color: '#374151', marginBottom: 12 },

  // --- Card & Status ---
  cardLarge: { backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10 },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  statusText: { fontSize: 16, fontWeight: '600', color: '#ef4444' },

  // --- Button Styles ---
  primaryButton: { width: '100%', paddingVertical: 12, borderRadius: 12, backgroundColor: '#10b981', alignItems: 'center', marginBottom: 8 },
  uploadButton: { backgroundColor: '#2563eb' },
  primaryButtonText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  disabledButton: { opacity: 0.6 },
  gotoAnalytics: { marginTop: 20, alignItems: 'center' },
  gotoAnalyticsText: { color: '#2563eb', fontWeight: '700', fontSize: 16 },

  // --- Text & Messages ---
  centerSmallText: { textAlign: 'center', marginTop: 8, fontSize: 13, fontWeight: '600' },
  infoText: { color: '#1d4ed8' },
  errorText: { color: '#dc2626' },
  infoBox: { backgroundColor: '#eff6ff', padding: 10, borderRadius: 8 },
  infoTextBold: { color: '#1d4ed8', fontWeight: '600', fontSize: 14 },
  
  // --- Drawer Styles ---
  drawerOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 },
  drawerBackdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#000', opacity: 0.4 },
  drawer: { width: 260, height: '100%', backgroundColor: '#fff', padding: 18, shadowColor: '#000', shadowOpacity: 0.2 },
  drawerClose: { position: 'absolute', top: 10, right: 10 },
  drawerCloseText: { fontSize: 22, color: '#374151' },
  drawerTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12, color: '#2563eb' },
  navItem: { paddingVertical: 10, paddingHorizontal: 8, borderRadius: 8, marginBottom: 8 },
  navItemActive: { backgroundColor: '#ebf5ff' },
  navItemText: { color: '#374151' },
  navItemTextActive: { color: '#1d4ed8', fontWeight: '700' },

  // --- Section Card & List Styles ---
  sectionCard: { backgroundColor: '#fff', borderRadius: 12, padding: 12, shadowColor: '#000', shadowOpacity: 0.03 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 8, color: '#374151' },
  smallMutedText: { color: '#6b7280', fontSize: 12 },
  listBox: { maxHeight: 260, borderRadius: 8, borderWidth: 1, borderColor: '#f3f4f6', backgroundColor: '#fff' },
  listRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  listRowText: { color: '#374151' },
  profileRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  
  // --- Selection Boxes (Radio/Checkbox) ---
  selectionBoxWrap: { width: 28, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  radioOuter: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#d1d5db', alignItems: 'center', justifyContent: 'center' },
  radioOuterSelected: { borderColor: '#2563eb', padding: 2 },
  radioInner: { width: '100%', height: '100%', borderRadius: 9, backgroundColor: '#2563eb' },
  checkbox: { width: 18, height: 18, borderWidth: 2, borderColor: '#d1d5db', alignItems: 'center', justifyContent: 'center' },
  checkboxSelected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  checkboxTick: { color: '#fff', fontWeight: '700' },

  // --- Player Item Styles ---
  playerAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  playerName: { fontSize: 14, fontWeight: '700', color: '#111827' },
  playerPosition: { fontSize: 12, color: '#6b7280' },

  // --- Filter Pills ---
  filterPill: { paddingVertical: 8, paddingHorizontal: 12, borderTopLeftRadius: 8, borderTopRightRadius: 8, marginRight: 6 },
  filterPillSelected: { borderBottomWidth: 4, borderBottomColor: '#2563eb', backgroundColor: '#f8fafc' },
  filterPillText: { color: '#6b7280' },
  filterPillTextSelected: { color: '#1d4ed8', fontWeight: '700' },
  tabRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#f3f4f6', marginBottom: 12 },
  
  // --- Dropdown & Controls ---
  dropdownBtn: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb', flex: 1, marginRight: 8 },
  iconButton: { padding: 8, borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  
  // --- Modal Styles ---
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' },
  modalCenteredContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '80%', backgroundColor: '#fff', borderRadius: 10, padding: 8, maxHeight: '40%' },
  dropdownItem: { paddingVertical: 12, paddingHorizontal: 8 },
  dropdownItemSelected: { backgroundColor: '#eff6ff' },
  dropdownItemText: { color: '#374151' },
  dropdownItemTextSelected: { color: '#2563eb', fontWeight: '700' },

  // --- Graph & Tooltip Styles ---
  emptyGraph: { height: 320, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f9fafb', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  emptyGraphText: { color: '#6b7280', fontSize: 16, textAlign: 'center' },
  loadingArea: { height: 320, justifyContent: 'center', alignItems: 'center' },
  legendRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 10, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 8, marginVertical: 4 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 4 },
  legendText: { fontSize: 10, color: '#6b7280' },
  // Added Tooltip Styles (used implicitly by VictoryTooltip or a Custom component)
  tooltip: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  tooltipTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  tooltipText: {
    fontSize: 12,
    color: '#374151',
  },
  tooltipValue: {
    fontWeight: '800',
    color: '#2563eb',
  },
});