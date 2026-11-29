import {
  useInfiniteQuery,
  UseInfiniteQueryOptions,
  UseInfiniteQueryResult,
  QueryKey,
} from "@tanstack/react-query";
import { makeRequest, MakeRequestOptions } from "./MakeRequest";

export interface PaginatedResponse<T> {
  data: T[];
  hasMore: boolean;
  nextPage?: number;
}

export function useInfiniteRequestQuery<TItem = unknown>(
  key: QueryKey,
  requestConfigBuilder: (pageParam: number) => MakeRequestOptions,
  options?: Omit<
    UseInfiniteQueryOptions<
      PaginatedResponse<TItem>, // TQueryFnData
      Error, // TError
      PaginatedResponse<TItem>, // TData
      QueryKey, // TQueryKey
      number // TPageParam
    >,
    "queryKey" | "queryFn" | "getNextPageParam"
  >
): UseInfiniteQueryResult<PaginatedResponse<TItem>, Error> {
  return useInfiniteQuery<
    PaginatedResponse<TItem>,
    Error,
    PaginatedResponse<TItem>,
    readonly unknown[],
    number
  >({
    queryKey: key,
    queryFn: ({ pageParam = 1 }) =>
      makeRequest<PaginatedResponse<TItem>>(requestConfigBuilder(pageParam)),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextPage ?? null : undefined,
    initialPageParam: 1,
    retry: 2,
    ...options,
  });
}
