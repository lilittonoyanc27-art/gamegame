/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppScreen = 'menu' | 'learn';

export interface IrregularParticipio {
  infinitive: string;
  participio: string;
  armenian: string;
  emoji: string;
  isImportant?: boolean;
}

export interface Example {
  spanish: string;
  armenian: string;
}

export interface GrammarRule {
  title: string;
  description: string;
  formula: string;
  examples: Example[];
}
