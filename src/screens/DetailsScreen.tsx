import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { deleteUser } from '../redux/usersSlice';

export default function DetailsScreen({ route, navigation }: any) {
  const { id } = route.params;
  const user = useSelector((s: RootState) => s.users.items.find(u => String(u.id) === String(id)));
  const dispatch = useDispatch<AppDispatch>();

  if (!user) return <View style={{ padding:16 }}><Text>User not found.</Text></View>;

  const addr = user.address ? `${user.address.street}, ${user.address.suite ?? ''} ${user.address.city}`.trim() : '—';

  return (
    <View style={{ padding:16 }}>
      <Text style={{ fontSize:22, fontWeight:'700', marginBottom:12 }}>{user.name}</Text>
      <Text style={{ color:'#6B7280', fontSize:12, marginTop:6 }}>Email</Text><Text>{user.email}</Text>
      <Text style={{ color:'#6B7280', fontSize:12, marginTop:6 }}>Phone</Text><Text>{user.phone || '—'}</Text>
      <Text style={{ color:'#6B7280', fontSize:12, marginTop:6 }}>Website</Text><Text>{user.website || '—'}</Text>
      <Text style={{ color:'#6B7280', fontSize:12, marginTop:6 }}>Address</Text><Text>{addr}</Text>

      <View style={{ flexDirection:'row', gap: 12, marginTop: 20 }}>
        <Pressable onPress={()=>navigation.navigate('EditUser', { id: user.id })} style={{ backgroundColor:'#E0E7FF', paddingHorizontal:14,paddingVertical:10, borderRadius:10 }}>
          <Text style={{ color:'#4F46E5', fontWeight:'700' }}>Edit</Text>
        </Pressable>
        <Pressable onPress={()=>{ dispatch(deleteUser(user.id)); navigation.goBack(); }} style={{ backgroundColor:'#FEE2E2', paddingHorizontal:14,paddingVertical:10, borderRadius:10 }}>
          <Text style={{ color:'#DC2626', fontWeight:'700' }}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}
