import React, { useState } from 'react';
import { ScrollView, Text, TextInput, Pressable, Alert, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { updateUser } from '../redux/usersSlice';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EditUserScreen({ route, navigation }: any) {
  const { id } = route.params;
  const original = useSelector((s: RootState) => s.users.items.find(u => String(u.id) === String(id)));
  const [name, setName] = useState(original?.name || '');
  const [email, setEmail] = useState(original?.email || '');
  const [company, setCompany] = useState(original?.company?.name || '');
  const dispatch = useDispatch<AppDispatch>();

  const submit = () => {
    if (!name.trim() || !email.trim()) return Alert.alert('Validation', 'Name and email are required.');
    if (!emailRegex.test(email.trim())) return Alert.alert('Validation', 'Please enter a valid email.');
    const updated = { ...(original as any), id: original?.id ?? id, name: name.trim(), email: email.trim(), company: company ? { name: company } : undefined };
    dispatch(updateUser(updated as any));
    navigation.goBack();
  };

  if (!original) return <View style={{ padding:16 }}><Text>User not found.</Text></View>;

  return (
    <ScrollView contentContainerStyle={{ padding:16, gap: 12 }}>
      <Text style={{ fontSize:20, fontWeight:'700' }}>Edit user</Text>
      <TextInput placeholder="Full name *" value={name} onChangeText={setName} style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <TextInput placeholder="Email *" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <TextInput placeholder="Company (optional)" value={company} onChangeText={setCompany} style={{ backgroundColor:'#F3F4F6', borderRadius:10, padding:12, borderWidth:1, borderColor:'#E5E7EB' }} />
      <Pressable onPress={submit} style={{ backgroundColor:'#4F46E5', paddingVertical:12, borderRadius:12, alignItems:'center' }}>
        <Text style={{ color:'white', fontWeight:'700' }}>Update</Text>
      </Pressable>
    </ScrollView>
  );
}
