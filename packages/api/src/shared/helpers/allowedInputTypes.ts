import { InputType } from '../enums/contribution/contribution.enum';
import { DataType } from '../enums/datasets/datasets.enum';

type T = Record<DataType, InputType[]>;

const allowedInputTypes: T = {
  string: [
    InputType.TEXT,
    InputType.SELECT,
    InputType.MULTISELECT,
    InputType.TEXT_AREA,
    InputType.IMAGE,
  ],
  int: [InputType.TEXT, InputType.SELECT, InputType.MULTISELECT, InputType.VOLUME],
  float: [InputType.TEXT, InputType.VOLUME],
  boolean: [InputType.SELECT, InputType.SWITCH],
  text: [InputType.TEXT_AREA, InputType.IMAGE],
};

export const getAllowedInputType = (DT: DataType) => {
  return allowedInputTypes[DT];
};
