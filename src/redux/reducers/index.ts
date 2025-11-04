
import { combineReducers } from 'redux'
import authReducer from "./authReducer";
import userReducer from './userReducer';

const reducers = {
    auth: authReducer,
    user: userReducer,
}

export default combineReducers(reducers);