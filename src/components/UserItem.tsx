import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { User } from '../types/User';

interface Props {
  user: User;
  onPress: () => void;
  onDelete?: () => void;
}
export default function UserItem({ user, onPress, onDelete }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.avatar}><Text style={styles.avatarText}>{user.name?.slice(0,1).toUpperCase()}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        {user.company?.name ? <Text style={styles.company}>{user.company.name}</Text> : null}
      </View>
      {onDelete ? <Pressable onPress={onDelete}><Text style={styles.delete}>Delete</Text></Pressable> : null}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row:{flexDirection:'row',alignItems:'center',gap:12,padding:12,borderBottomWidth:1,borderColor:'#E5E7EB'},
  avatar:{width:42,height:42,borderRadius:21,backgroundColor:'#EEF2FF',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#C7D2FE'},
  avatarText:{color:'#4F46E5',fontWeight:'700'},
  name:{fontSize:16,fontWeight:'600'},
  email:{fontSize:12,color:'#6B7280'},
  company:{fontSize:12,color:'#6B7280'},
  delete:{color:'#DC2626',fontWeight:'700'}
});
