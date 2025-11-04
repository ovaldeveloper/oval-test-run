import { Dispatch } from "react";
import store from "store";
import axios from "axios"
import { alertActions } from "./alertActions";
import { AnyAction } from 'redux';
import toast from "react-hot-toast";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const loginApi = (payload: object, history: any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const url = BASE_URL + "/users/auth/login";
    try {
        const response = await axios.post(url, payload);
        const responseData = response.data.data.user;
        store.set("launchP_d", responseData);
        store.set("launchp_access_token", response.data.data.user.token);

        toast.success(response?.data?.message);

        // Redirect based on payment status
        if (!responseData?.isPaymentMade) {
            history.push("/welcome");
        } else {
            history.push("/dashboard");
        }
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};


export const signupApi = (payload: object, history: any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const url = BASE_URL + "/users/auth/register";
    try {
        const response = await axios.post(url, payload);
        const responseData = response?.data?.data?.user;
        store.set("launchP_d", responseData);
        store.set("launchp_access_token", response?.data?.data?.user?.token);

        toast.success(response?.data?.message);

        history.push("/welcome");
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};

export const forgotPasswordApi = (payload: object, history: any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const url = BASE_URL + "/users/password/request";
    try {
        const response = await axios.post(url, payload);
        const responseData = response?.data;

        toast.success(response?.data?.message);
        if(responseData?.success){
            history.push("/reset-password");
        }
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};

export const resetPasswordApi = (payload: object, history: any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const url = BASE_URL + "/users/password/reset";
    try {
        const response = await axios.post(url, payload);
        const responseData = response?.data;

        toast.success(response?.data?.message);
        if(responseData?.success){
            history.push("/signin");
        }
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};