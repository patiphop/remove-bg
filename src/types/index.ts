export type ModelType = 'isnet' | 'isnet_fp16' | 'isnet_quint8';

export interface ProcessingStage {
  stage: 'idle' | 'downloading' | 'processing' | 'complete';
  progress: number;
}
