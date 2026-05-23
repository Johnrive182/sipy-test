import {useMutation} from '@tanstack/react-query';
import {useAuth} from '../../../shared/contexts';

export function useLogin() {
  const {login} = useAuth();

  return useMutation({
    mutationKey: ['auth', 'login'],
    mutationFn: ({
      username,
      password,
      remember,
    }: {
      username: string;
      password: string;
      remember: boolean;
    }) => login(username, password, remember),
  });
}
