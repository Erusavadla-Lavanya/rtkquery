import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { NewsResponse } from "../types/type";

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://newsapi.org/v2/",
  }),
  endpoints: (builder) => ({
    getSportsNews: builder.query<NewsResponse, void>({
      query: () =>
        `top-headlines?category=sports&apiKey=693c6612d48f4ee99703c3f853978724`,
    }),
  }),
});

export const { useGetSportsNewsQuery } = newsApi;
