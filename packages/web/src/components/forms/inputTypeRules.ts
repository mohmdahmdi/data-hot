import { InputType } from '@/types/forms';

export const ALLOWED_INPUT_TYPES: Record<string, InputType[]> = {
  string: ['text', 'select', 'multiselect', 'text_area', 'image'],
  int: ['text', 'select', 'multiselect', 'volume'],
  float: ['text', 'volume'],
  boolean: ['select', 'switch'],
  text: ['text_area', 'image'],
};

export const INPUT_TYPE_LABELS: Record<InputType, string> = {
  text: 'Text input',
  select: 'Select (single choice)',
  multiselect: 'Multi-select',
  volume: 'Number',
  text_area: 'Text area',
  image: 'Image upload',
  switch: 'Toggle (yes/no)',
};

export const needsOptions = (inputType: InputType) =>
  inputType === 'select' || inputType === 'multiselect';

export const defaultInputTypeFor = (dataType: string): InputType =>
  ALLOWED_INPUT_TYPES[dataType]?.[0] ?? 'text';
