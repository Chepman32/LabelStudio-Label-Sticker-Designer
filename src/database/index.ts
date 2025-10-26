// Database initialization

import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { schema } from './schema';
import { DesignModel } from './models/Design';

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'labelstudio',
  jsi: true, // For better performance
  onSetUpError: (error) => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [DesignModel],
});

export * from './models/Design';
