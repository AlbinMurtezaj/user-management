import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface Props { value: string; onChange: (t: string)=>void }
export default function SearchBar({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by name or email..."
        value={value}
        onChangeText={onChange}
        autoCapitalize="none"
        style={styles.input}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 8 },
  input: { backgroundColor:'#F3F4F6', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth:1, borderColor:'#E5E7EB' }
});
