import { Dispatch } from "react";
import store from "store";
import axios from "axios"
import { alertActions } from "./alertActions";
import { AnyAction } from 'redux';
import toast from "react-hot-toast";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://careerlaunchpad.herokuapp.com/api/v1";

export const updatePaymentStatusApi = (history: any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const token = store.get("launchp_access_token");
    const user = store.get("launchP_d");
    const url = BASE_URL + "/users/payment-status";
    try {
        const response = await axios.put(url, {}, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        store.set("launchP_d", {
            ...user,
            isPaymentMade: true
        })

        history.push("/dashboard");
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};

export const updateUserBioDataApi = (payload: object) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const token = store.get("launchp_access_token");
    const user = store.get("launchP_d");
    const url = BASE_URL + "/users/bio-data";
    try {
        const response = await axios.put(url, payload, {
            headers: {
                Authorization: "Bearer " + token
            }
        });
        
        store.set("launchP_d", {
            ...user,
            ...response?.data?.data?.user
        })

        toast.success(response?.data?.message);

        return {
            success: true
        }
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};


export const updateUserCourseStatusApi = (payload: object | any) => async (dispatch: Dispatch<AnyAction>) => {
    dispatch(alertActions.clear());

    const token = store.get("launchp_access_token");
    const user = store.get("launchP_d");
    const url = BASE_URL + "/users/course-status";
    try {
        const response = await axios.put(url, payload, {
            headers: {
                Authorization: "Bearer " + token
            }
        });
        
        store.set("launchP_d", {
            ...user,
            courseStatus: payload?.courseStatus,
        })
        
        return {
            success: true
        }
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something is wrong! Try again later!");
        dispatch(alertActions.error(error?.response?.data?.message));
    }
};

