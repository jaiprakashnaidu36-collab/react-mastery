# Redux in React: A Modern Guide (Redux Toolkit)

Redux is a predictable state container for JavaScript apps. While Redux can be used with any UI framework, it is most commonly used with React via the **React-Redux** library.

Today, the standard and recommended way to write Redux logic is by using **Redux Toolkit (RTK)**.

---

## 1. Core Concepts

* **Store**: A single JavaScript object that holds the global state of your application.
* **Slice**: A collection of Redux reducer logic and actions for a single feature in your app (e.g., `counterSlice`, `userSlice`).
* **Action**: A plain JavaScript object describing *what happened* (e.g., `{ type: 'counter/increment' }`).
* **Reducer**: A pure function that takes the current state and an action, and returns the new state.
* **Dispatch**: A function used to send actions to the store to trigger state updates.
* **Selector**: A function used to extract specific pieces of data from the store state.

---

## 2. Installation

Install both Redux Toolkit and React-Redux:

```bash
npm install @reduxjs/toolkit react-redux
```

---

## 3. Step-by-Step Setup

### Step 1: Create a Slice (`counterSlice.js`)

Use `createSlice` to automatically generate action creators and action types. Note that RTK uses Immer under the hood, allowing you to write "mutating" logic safely.

```javascript
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

// Export actions to be used in components
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Export the reducer to be added to the store
export default counterSlice.reducer;
```

### Step 2: Configure the Store (`store.js`)

Combine your slice reducers inside `configureStore`.

```javascript
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
```

### Step 3: Provide the Store to React (`main.jsx` or `index.js`)

Wrap your root `<App />` component with the `<Provider>` component and pass in your store.

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

### Step 4: Use Redux State and Actions in a Component (`Counter.jsx`)

Use `useSelector` to read data from the store and `useDispatch` to dispatch actions.

```jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from './counterSlice';

export function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>Increment (+1)</button>
      <button onClick={() => dispatch(decrement())}>Decrement (-1)</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Add 5</button>
    </div>
  );
}
```

---

## 4. Handling Async Logic (API Calls)

For asynchronous operations like fetching data from an API, use `createAsyncThunk`.

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  return response.json();
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;
```

---

## 5. Best Practices

1. **Keep local state local**: Don't put everything in Redux. Use `useState` for form inputs, modal toggles, or state only needed by one component.
2. **Use TypeScript**: If using TypeScript, define `RootState` and `AppDispatch` types from your store and create typed hooks (`useAppDispatch` and `useAppSelector`).
3. **Use Redux DevTools**: `configureStore` automatically enables the Redux DevTools browser extension, making debugging state changes much easier.