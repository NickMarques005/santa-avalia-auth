import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from '@tanstack/react-query';
import { makeRequest, MakeRequestOptions } from './MakeRequest';

export function useRequestMutation<
  TData = unknown,
  TVariables = void
>(
  config: {
    requestConfig: (args: TVariables) => MakeRequestOptions;
  } & Omit<
    UseMutationOptions<TData, Error, TVariables>,
    'mutationFn'
  >
): UseMutationResult<TData, Error, TVariables> {
  const { requestConfig, ...options } = config;

  return useMutation<TData, Error, TVariables>({
    mutationFn: (args) => makeRequest<TData>(requestConfig(args)),
    retry: 1,
    ...options,
  });
}