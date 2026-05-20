export const formatDataType = (type: string) => {
  const types: Record<string, string> = {
    string: 'String',
    int: 'Integer',
    float: 'Float',
    boolean: 'Boolean',
    text: 'Text',
    date: 'Date',
    datetime: 'DateTime',
  };
  return types[type] || type;
};
