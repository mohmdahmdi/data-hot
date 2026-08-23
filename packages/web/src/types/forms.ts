export type InputType =
  | 'text'
  | 'select'
  | 'multiselect'
  | 'volume'
  | 'text_area'
  | 'image'
  | 'switch';

export type FieldColumn = {
  id: string;
  name: string;
  data_type: string;
  nullable: boolean;
};

export type FormField = {
  id: string;
  title: string;
  input_type: InputType;
  nullable: boolean;
  options?: string[] | null;
  helpText?: string | null;
  column: FieldColumn;
};

export type DatasetForm = {
  id: string;
  name: string;
  description?: string | null;
  isPublic: boolean;
  submissionCount: number;
  createdAt: string;
  updatedAt: string;
  fields: FormField[];
  dataset?: { id: string; title: string };
};

export type PublicFormField = {
  id: string;
  title: string;
  input_type: InputType;
  nullable: boolean;
  options: string[] | null;
  helpText: string | null;
  dataType: string;
};

export type PublicForm = {
  id: string;
  name: string;
  description?: string | null;
  dataset: { id: string; title: string };
  fields: PublicFormField[];
};

export type CreateFieldPayload = {
  title: string;
  columnId: string;
  input_type?: InputType;
  nullable?: boolean;
  options?: string[];
  helpText?: string;
};

export type CreateFormPayload = {
  name: string;
  description?: string;
  datasetId: string;
  fields?: CreateFieldPayload[];
};

export type UpdateFormPayload = {
  name?: string;
  description?: string;
  isPublic?: boolean;
  fields?: CreateFieldPayload[];
};

export type IncomingDataChannel = { channel: string; count: number };
export type IncomingDataStatus = { status: string; count: number };

export type IncomingDataItem = {
  id: string;
  dataset: { id: string; title: string };
  contributor: { id: string; username: string };
  form: { id: string; name: string } | null;
  channel: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  totalRecords: number;
  submittedAt: string;
};

export type IncomingDataOverview = {
  totalSubmissions: number;
  totalRecords: number;
  byChannel: IncomingDataChannel[];
  byStatus: IncomingDataStatus[];
  recent: IncomingDataItem[];
};
