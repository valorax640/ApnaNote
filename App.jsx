import React from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import {APP_COLORS} from './src/constants/colors';

const App = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={APP_COLORS.cardBackground}
      />
      <AppNavigator />
    </GestureHandlerRootView>
  );
};

export default App;