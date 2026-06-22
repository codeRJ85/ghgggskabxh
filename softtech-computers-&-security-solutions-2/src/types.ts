/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  detailedDescription?: string;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  service: string;
  message: string;
}

export type Theme = 'light' | 'dark';

export interface AMCFeat {
  title: string;
  description: string;
}

export interface SecurityPoint {
  title: string;
  description: string;
}
