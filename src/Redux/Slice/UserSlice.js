import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: [],        
  userDone: null,      
  doneStatue: null,
  searchId: "",        
};




const UserSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    setUserInfo: (state, action) => {
      
     
      const payload = { ...action.payload };
      state.userInfo.push(payload);
    },
    clearUserInfo: (state) => {
      state.userInfo = [];
      state.doneStatue = false;
      state.userDone = null;
    },
    doneAndReplace: (state, action) => {
      if (action.payload) {
        state.userDone = action.payload;
        state.doneStatue = true;
      } else {
        state.doneStatue = false;
      }
    },
    setSearchId: (state, action) => {
      state.searchId = action.payload || "";
    },
  },
});

export const { setUserInfo, clearUserInfo, doneAndReplace, setSearchId } =
  UserSlice.actions;

export default UserSlice.reducer;
