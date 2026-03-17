import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

interface User {
  usuario: string;
  grupos: string[];
}

interface Group {
  grupo: string;
  gid: number;
  usuarios: string[];
}

export const useUsers = () => {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await api.get('/users/dashboard/users');
      return response.data;
    },
  });
};

export const useGroups = () => {
  return useQuery<Group[]>({
    queryKey: ['groups'],
    queryFn: async () => {
      const response = await api.get('/groups/');
      return response.data;
    },
  });
};

export const useSearchUsers = (user?: string, group?: string) => {
  return useQuery<User[]>({
    queryKey: ['users', 'search', user, group],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (user) params.append('user', user);
      if (group) params.append('group', group);
      
      const response = await api.get(`/users/search?${params.toString()}`);
      return response.data;
    },
    enabled: !!user || !!group,
  });
};