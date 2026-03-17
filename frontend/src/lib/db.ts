import { openDB, DBSchema } from 'idb';

interface NotesDB extends DBSchema {
  notes: {
    key: string;
    value: {
      usuario: string;
      note: string;
      updated_by: string;
      updated_at: string;
    };
  };
  audit_logs: {
    key: number;
    value: {
      id?: number;
      action: string;
      user: string;
      timestamp: string;
      details: string;
    };
    autoIncrement: true;
  };
}

export const initDB = async () => {
  return openDB<NotesDB>('samba_management_db', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('notes')) {
        db.createObjectStore('notes', { keyPath: 'usuario' });
      }
      if (!db.objectStoreNames.contains('audit_logs')) {
        db.createObjectStore('audit_logs', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};