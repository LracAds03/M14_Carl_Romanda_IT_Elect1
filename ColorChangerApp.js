// ColorChangerApp.js
import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

const ColorChangerApp = () => {
  const [bgColor, setBgColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.buttonGroup}>
        <Button title="White" onPress={() => setBgColor('white')} />
        <Button title="Violet" onPress={() => setBgColor('violet')} />
        <Button title="Yellow" onPress={() => setBgColor('yellow')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  buttonGroup: { gap: 10 },
});

export default ColorChangerApp;