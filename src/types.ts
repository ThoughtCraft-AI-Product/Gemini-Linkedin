/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PostAnalytics {
  style: string;
  hook_score: number;
  hook_note: string;
  engagement: string;
  pharma_score: number;
  strongest_line: string;
  best_time: string;
  one_fix: string;
}

export interface GeneratorResponse {
  post: string;
  thinking?: string;
  analytics: PostAnalytics;
  error?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  date: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
}
