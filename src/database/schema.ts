// WatermelonDB Schema

import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'designs',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'format', type: 'string' },
        { name: 'width', type: 'number' },
        { name: 'height', type: 'number' },
        { name: 'layers_json', type: 'string' }, // JSON stringified layers
        { name: 'thumbnail_uri', type: 'string', isOptional: true },
        { name: 'tags_json', type: 'string' }, // JSON stringified tags array
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'templates',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'category', type: 'string' },
        { name: 'format', type: 'string' },
        { name: 'width', type: 'number' },
        { name: 'height', type: 'number' },
        { name: 'layers_json', type: 'string' },
        { name: 'thumbnail_uri', type: 'string' },
        { name: 'is_pro', type: 'boolean' },
        { name: 'tags_json', type: 'string' },
      ],
    }),
  ],
});
