import { createSlice } from "@reduxjs/toolkit";


const iniitialState = {
  name: "John Doe",
  profileImage: "https://i.pravatar.cc/150",
};

const userSlice = createSlice({
  name: "user",
  initialState: iniitialState,

  reducers: {
    getUser: (state) => {
      return state;
    },
  },
});

export const { getUser } = userSlice.actions;
export default userSlice.reducer;