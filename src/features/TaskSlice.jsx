import { createSlice } from "@reduxjs/toolkit";

/**
 * =========================================================
 * 2) Basic Action Creation (plain Redux action object)
 *    { type: "INCREMENT" }
 * =========================================================
 */
export const incrementAction = { type: "INCREMENT" };

/**
 * =========================================================
 * 3) Action with Payload (plain Redux action object)
 *    { type: "ADD_USER", payload: { ...userDetails } }
 * =========================================================
 */
export const addUserAction = (userDetails) => ({
  type: "ADD_USER",
  payload: userDetails,
});

/**
 * =========================================================
 * 4) Multiple Actions (types)
 * =========================================================
 */
export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";
export const RESET = "RESET";
export const ADD_USER = "ADD_USER";

/**
 * =========================================================
 * 5) Action Creators (return action objects)
 * =========================================================
 */
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const reset = () => ({ type: RESET });
export const addUser = (userDetails) => ({ type: ADD_USER, payload: userDetails });

/**
 * =========================================================
 * Redux Toolkit Slice (recommended modern Redux)
 * We'll map the same concepts using createSlice:
 * - actions generated automatically
 * - reducer logic inside reducers: {}
 * =========================================================
 */
const initialState = {
  counter: 0,
  users: [],
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    incrementRTK: (state) => {
      state.counter += 1;
    },
    decrementRTK: (state) => {
      state.counter -= 1;
    },
    resetRTK: (state) => {
      state.counter = 0;
    },
    addUserRTK: (state, action) => {
      state.users.push(action.payload);
    },
  },
});

export const { incrementRTK, decrementRTK, resetRTK, addUserRTK } = taskSlice.actions;

/**
 * =========================================================
 * 6) Reducer Implementation (handles INCREMENT/DECREMENT)
 * Plain Redux-style reducer (for learning)
 * =========================================================
 */
export function plainReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, counter: state.counter + 1 };
    case DECREMENT:
      return { ...state, counter: state.counter - 1 };
    case RESET:
      return { ...state, counter: 0 };
    case ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    default:
      return state;
  }
}

/**
 * We export RTK slice reducer as default for store usage.
 */
export default taskSlice.reducer;
