import { createSlice, createAsyncThunk, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { fetchUsersApi } from '../services/api';
import { User } from '../types/User';

export const fetchUsers = createAsyncThunk<User[]>('users/fetch', fetchUsersApi);

interface UsersState {
  items: User[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  search: string;
}
const initialState: UsersState = { items: [], status: 'idle', error: null, search: '' };

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: {
      reducer(state, action: PayloadAction<User>) { state.items.unshift(action.payload); },
      prepare(user: Omit<User, 'id'>) { return { payload: { id: nanoid(), ...user } as User }; }
    },
    updateUser(state, action: PayloadAction<User>) {
      const idx = state.items.findIndex(u => String(u.id) === String(action.payload.id));
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteUser(state, action: PayloadAction<string | number>) {
      state.items = state.items.filter(u => String(u.id) !== String(action.payload));
    },
    setSearch(state, action: PayloadAction<string>) { state.search = action.payload; }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, (state)=>{ state.status='loading'; })
      .addCase(fetchUsers.fulfilled, (state, action)=>{ state.status='succeeded'; state.items = action.payload; })
      .addCase(fetchUsers.rejected, (state, action)=>{ state.status='failed'; state.error = action.error.message || 'Failed'; });
  }
});

export const { addUser, updateUser, deleteUser, setSearch } = usersSlice.actions;
export default usersSlice.reducer;
