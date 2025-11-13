// hooks/useResponsiveStyles.js
import { useState, useEffect } from 'react';
import { Dimensions, StyleSheet } from 'react-native';

const useResponsiveStyles = () => {
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const updateDimensions = ({ window }) => {
      setScreenWidth(window.width);
    };
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  const isTabletOrAbove = screenWidth >= 768;
  const isLargeScreen = screenWidth >= 1024;

  return {
    isTabletOrAbove,
    isLargeScreen,
    responsiveStyles: StyleSheet.create({
      headerProfileTextWrap: {
        marginLeft: 8,
        display: isTabletOrAbove ? 'flex' : 'none',
      },
      compareContainer: {
        flexDirection: isTabletOrAbove ? 'row' : 'column',
        gap: 12,
      },
      leftColumn: {
        width: isTabletOrAbove ? '35%' : '100%',
        paddingRight: isTabletOrAbove ? 8 : 0,
        marginBottom: isTabletOrAbove ? 0 : 12,
      },
      rightColumn: {
        width: isTabletOrAbove ? '65%' : '100%',
      },
      controlsRowResponsive: {
        flexDirection: isTabletOrAbove ? 'row' : 'column',
        alignItems: isTabletOrAbove ? 'center' : 'stretch',
        marginBottom: 12,
      },
      dropdownMarginResponsive: {
        marginBottom: isTabletOrAbove ? 0 : 8,
        marginRight: isTabletOrAbove ? 8 : 0,
        flex: 1,
      }
    }),
  };
};

export default useResponsiveStyles;