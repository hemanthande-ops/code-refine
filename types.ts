
export enum Language {
  PYTHON = 'python',
  JAVASCRIPT = 'javascript',
  JAVA = 'java',
}

export interface ReviewResult {
  issues: string[];
  optimizations: string[];
  optimized_code: string;
  quality_score: number;
}

export interface ApiResponse {
  data?: ReviewResult;
  error?: string;
  loading: boolean;
}
