import { apiSlice } from "../api/apiSlice";
import { userRegistration } from "./authSlice";

type registerResponse = {
  message: string;
  activationToken: string;
};

type registrationData = {
  name: string;
  email: string;
  password: string;
};

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation<registerResponse, registrationData>({
      query: (data) => ({
        // Backend: POST /api/v1/users/register
        url: "/api/v1/users/register",
        method: "POST",
        body: data,
        credentials: "include" as const,
      }),
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            userRegistration({
              token: data.activationToken,
            }),
          );
        } catch (error: any) {
          console.error(error);
        }
      },
    }),

    activateUser: builder.mutation({
      query: ({ activationToken, activationCode }) => ({
        // Backend: POST /api/v1/users/activate  (token + code in body)
        url: "/api/v1/users/activate",
        method: "POST",
        credentials: "include" as const,
        body: { activationToken, activationCode },
      }),
    }),
  }),
});

export const { useRegisterUserMutation, useActivateUserMutation } = authApi;
