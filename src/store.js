import {configureStore} from '@reduxjs/toolkit'
import nurseryReducer from './state/nurseryParadiseSlice'

const store = configureStore({
    reducer: {
        nursery: nurseryReducer
    }
})

export default store;