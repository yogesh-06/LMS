import { apiSlice } from "../api/apiSlice";
import { userLogin, userLogout, userRegistration } from "./authSlice";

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
        url: "/api/v1/users/activate",
        method: "POST",
        credentials: "include" as const,
        body: { activationToken, activationCode },
      }),
    }),

    loginUser: builder.mutation({
      query: ({ email, password }) => ({
        url: "/api/v1/users/login",
        method: "POST",
        body: { email, password },
        credentials: "include" as const,
      }),
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            userLogin({
              accessToken: data.accessToken || "",
              user: data.user,
            }),
          );
        } catch (error: any) {
          console.log(error);
        }
      },
    }),

    logoutUser: builder.mutation({
      query: () => ({
        url: "/api/v1/users/logout",
        method: "GET",
        credentials: "include" as const,
      }),
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
        } catch (error) {
          // Still clear local session even if API rejects (e.g. role guard)
          console.log(error);
        } finally {
          dispatch(userLogout());
        }
      },
    }),

    socialAuth: builder.mutation({
      query: ({ email, name, avatar }) => ({
        url: "/api/v1/users/social-auth",
        method: "POST",
        body: { email, name, avatar },
        credentials: "include" as const,
      }),
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            userLogin({
              accessToken: data.accessToken || "",
              user: data.user,
            }),
          );
        } catch (error: any) {
          console.log(error);
        }
      },
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useActivateUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useSocialAuthMutation,
} = authApi;
