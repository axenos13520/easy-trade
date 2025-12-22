import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export enum Page {
    Home,
    Contact,
    About,
    SignUp,
    Account,
}

interface PageState {
    type: Page;
}

const initialState: PageState = { type: Page.Home };

export const pageSlice = createSlice({
    name: "page",
    initialState,
    reducers: {
        setPage: (state: PageState, action: PayloadAction<Page>) => {
            state.type = action.payload;
        },
    },
});

export const { setPage } = pageSlice.actions;

export default pageSlice.reducer;
