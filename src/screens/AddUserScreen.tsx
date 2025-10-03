import React, { useState } from 'react';
import { ScrollView, Text, TextInput, Pressable, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../redux/store';
import { addUser } from '../redux/usersSlice';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AddUserScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const dispatch = useDispatch<AppDispatch>();

  const submit = () => {
    if (!name.trim() || !email.trim()) return Alert.alert('Validation', 'Name and email are required.');
    if (!emailRegex.test(email.trim())) return Alert.alert('Validation', 'Please enter a valid email.');
    dispatch(addUser({ name: name.trim(), email: email.trim(), company: company ? { name: company } : undefined } as any));
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={{ padding:16, gap: 12 }}>
      <Text style={{ fontSize:20, fontWeight:'700' }}>Add a new user</Text>
      <TextInput placeholder="Full name *" value={name} onChangeText={setName} style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <TextInput placeholder="Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <TextInput placeholder="Company (optional)" value={company} onChangeText={setCompany} style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <Pressable onPress={submit} style={{ backgroundColor:'#4F46E5', paddingVertical:12, borderRadius:12, alignItems:'center' }}>
        <Text style={{ color:'white', fontWeight:'700' }}>Save</Text>
      </Pressable>
    </ScrollView>
  );
}
