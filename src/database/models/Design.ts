// WatermelonDB Model - Design

import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';
import { Design as DesignType, Layer } from '../../types';

export class DesignModel extends Model {
  static table = 'designs';

  @field('name') name!: string;
  @field('format') format!: string;
  @field('width') width!: number;
  @field('height') height!: number;
  @field('layers_json') layersJson!: string;
  @field('thumbnail_uri') thumbnailUri?: string;
  @field('tags_json') tagsJson!: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  // Helper methods
  getLayers(): Layer[] {
    try {
      return JSON.parse(this.layersJson) as Layer[];
    } catch {
      return [];
    }
  }

  getTags(): string[] {
    try {
      return JSON.parse(this.tagsJson) as string[];
    } catch {
      return [];
    }
  }

  toDesign(): DesignType {
    return {
      id: this.id,
      name: this.name,
      format: this.format as DesignType['format'],
      width: this.width,
      height: this.height,
      layers: this.getLayers(),
      thumbnailUri: this.thumbnailUri,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
      tags: this.getTags(),
    };
  }
}
