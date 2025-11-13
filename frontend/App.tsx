// App.js
import React, { useState, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';

// Imports from the new file structure
import { Header, DrawerContent } from './components/Common/UI';
import HomeScreen from './components/Screens/HomeScreen';
import CompareScreen from './components/Screens/CompareScreen';
import ProfileScreen from './components/Screens/ProfileScreen';
import { styles } from './styles/AppStyles';

const App = () => {
  const [currentPage, setCurrentPage] = useState('Compare');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const renderPage = useMemo(() => {
    switch (currentPage) {
      case 'Home':
        return <HomeScreen onNavigate={setCurrentPage} />;
      case 'Profiles':
        return <ProfileScreen />;
      case 'Compare':
        return <CompareScreen />;
      default:
        return <HomeScreen onNavigate={setCurrentPage} />;
    }
  }, [currentPage]);

  return (
    <SafeAreaView style={styles.appRoot}>
      <Header onMenuPress={() => setIsDrawerOpen(true)} />
      <View style={styles.mainContent}>
        {renderPage}
      </View>

      {isDrawerOpen && (
        <DrawerContent
          currentPage={currentPage}
          onNavigate={(page) => {
            setCurrentPage(page);
            setIsDrawerOpen(false);
          }}
          onClose={() => setIsDrawerOpen(false)}
        />
      )}
    </SafeAreaView>
  );
};

export default App;