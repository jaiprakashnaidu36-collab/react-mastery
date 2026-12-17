// import {configureStore} from '@reduxjs/toolkit';
// import todoReducer from '../Features/todo/Todoslice';                                                     '
// export const store = configureStore({
//     reducer : todoReducer
// })

import {configureStore} from '@reduxjs/toolkit'
import todoReducer from '../Features/todo/Todoslice'
export const store = configureStore({
    reducer : todoReducer
})