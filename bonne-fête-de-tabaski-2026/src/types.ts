/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CelebrationBlessing {
  id: string;
  text: string;
  theme: string;
  tag: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  url: string;
}
