import Actions from "../types";

export const alertActions = {
  success,
  error,
  info,
  warning,
  clear,
};

function success(message: any) {
  return { type: Actions.ALERT_SUCCESS, message };
}

function error(message: any) {
  return { type: Actions.ALERT_ERROR, message };
}

function info(message: any) {
  return { type: Actions.ALERT_INFO, message };
}

function warning(message: any) {
  return { type: Actions.ALERT_WARNING, message };
}

function clear() {
  return { type: Actions.ALERT_CLEAR };
}

export const clearOnComponentUnmount = () => (dispatch: (arg0: { type: string; }) => void) => {
  dispatch(alertActions.clear());
};
