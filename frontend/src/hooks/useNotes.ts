import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { initDB } from '@/lib/db';

export const useNotes = (usuario: string) => {
  const queryClient = useQueryClient();

  const { data: note, isLoading } = useQuery({
    queryKey: ['notes', usuario],
    queryFn: async () => {
      const db = await initDB();
      return db.get('notes', usuario);
    },
    enabled: !!usuario,
  });

  const saveNote = useMutation({
    mutationFn: async (newNote: string) => {
      const db = await initDB();
      // Obter usuário logado (simulado para exemplo)
      const currentUser = 'Admin'; // Em produção, viria do contexto de auth
      const noteData = {
        usuario,
        note: newNote,
        updated_by: currentUser,
        updated_at: new Date().toISOString(),
      };
      await db.put('notes', noteData);
      
      // Registrar log de auditoria
      await db.add('audit_logs', {
        action: 'UPDATE_NOTE',
        user: currentUser,
        timestamp: new Date().toISOString(),
        details: `Nota atualizada para usuário ${usuario}`,
      });
      
      return noteData;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', usuario] });
      queryClient.invalidateQueries({ queryKey: ['audit_logs'] });
    },
  });

  return { note, isLoading, saveNote };
};