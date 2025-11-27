import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentRole: 'Team Lead',
  currentUser: {
    id: 1,
    name: "Rishabh (You)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rishabh" 
  }
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {

    switchRole: (state, action) => {
      state.currentRole = action.payload;
    },

    setUser: (state, action) => {
      state.currentUser = action.payload;
    }
  }
});

export const { switchRole, setUser } = roleSlice.actions;
export default roleSlice.reducer;