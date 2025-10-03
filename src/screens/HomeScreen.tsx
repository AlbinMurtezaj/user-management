import React, { useEffect, useMemo } from 'react';
import { View, FlatList, Pressable, Text, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { fetchUsers, deleteUser, setSearch } from '../redux/usersSlice';
import SearchBar from '../components/SearchBar';
import UserItem from '../components/UserItem';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status, error, search } = useSelector((s: RootState) => s.users);

  useEffect(() => { if (status === 'idle') dispatch(fetchUsers()); }, [status]);

  const data = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(u =>
      (u.name && u.name.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q))
    );
  }, [items, search]);

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={search} onChange={(t)=>dispatch(setSearch(t))} />
      <View style={{ paddingHorizontal: 16, alignItems: 'flex-end', paddingBottom: 6 }}>
        <Pressable onPress={()=>navigation.navigate('AddUser')} style={{ backgroundColor:'#4F46E5', paddingHorizontal:14, paddingVertical:10, borderRadius:10 }}>
          <Text style={{ color:'white', fontWeight:'700' }}>+ Add User</Text>
        </Pressable>
      </View>

      {status === 'loading' && <ActivityIndicator style={{ marginTop: 20 }} />}
      {status === 'failed' && <Text style={{ color:'red', padding:16 }}>{error}</Text>}

      <FlatList
        data={data}
        keyExtractor={(i)=>String(i.id)}
        renderItem={({ item }) => (
          <UserItem
            user={item}
            onPress={()=>navigation.navigate('Details', { id: item.id })}
            onDelete={()=>dispatch(deleteUser(item.id))}
          />
        )}
      />
    </View>
  );
}
