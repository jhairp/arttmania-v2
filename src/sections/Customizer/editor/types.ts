export interface Point { x: number; y: number }

interface LayerBase {
  id: string;
  /** Centro, tamaño y giro (radianes) en la cuadrícula 1000 x 1000 del producto */
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
}
export interface ImageLayer extends LayerBase { kind: 'image'; assetId: string; demo?: boolean }
export interface TextLayer extends LayerBase { kind: 'text'; text: string; color: string; font: string }
export type Layer = ImageLayer | TextLayer;

export interface Asset {
  id: string;
  name: string;
  /** Archivo original del cliente, sin modificar (el colibrí de muestra no lo tiene) */
  file?: File;
  drawable: CanvasImageSource;
  w: number;
  h: number;
}

/** Lo que se puede deshacer y rehacer */
export interface DesignDoc { mockupId: string; colorId: string; layers: Layer[] }
