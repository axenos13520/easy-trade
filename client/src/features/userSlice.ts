import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    userId?: number;
    fullname?: string;
}

const initialState: UserState = {};

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state: UserState, action: PayloadAction<UserState>) => {
            state.userId = action.payload.userId;
            state.fullname = action.payload.fullname;
        },
    },
});

export const { setUser } = userSlice.actions;

export default userSlice.reducer;
