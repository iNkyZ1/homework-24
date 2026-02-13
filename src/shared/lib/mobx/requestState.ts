export type RequestStatus = "idle" | "pending" | "success" | "error";

export type RequestState = {
  status: RequestStatus;
  error: string | null;
};

export const createRequestState = (): RequestState => ({
  status: "idle",
  error: null,
});

export const setPending = (state: RequestState) => {
  state.status = "pending";
  state.error = null;
};

export const setSuccess = (state: RequestState) => {
  state.status = "success";
  state.error = null;
};

export const setError = (state: RequestState, errorMessage: string) => {
  state.status = "error";
  state.error = errorMessage;
};

export const isPending = (state: RequestState) => state.status === "pending";
export const isError = (state: RequestState) => state.status === "error";
export const isSuccess = (state: RequestState) => state.status === "success";
