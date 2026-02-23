const errorBase = {
  error: { type: 'string', description: 'Machine-readable error code' },
  message: { type: 'string', description: 'Human-readable error message' }
};

const validationError = {
  ...errorBase,
  details: { type: 'object', description: 'Validation details per field' }
};

export const idParams = {
  type: 'object',
  required: ['id'],
  properties: { id: { type: 'string', description: 'Mongo ObjectId' } }
};

export const schoolIdQuery = {
  type: 'object',
  properties: { schoolId: { type: 'string', description: 'Filter by school id' } }
};

export const ok = (properties) => ({ 200: { type: 'object', properties } });
export const okArray = (item) => ({ 200: { type: 'array', items: item } });

export const authErrors = {
  400: { type: 'object', properties: validationError },
  401: { type: 'object', properties: errorBase },
  403: { type: 'object', properties: errorBase },
  404: { type: 'object', properties: errorBase },
  409: { type: 'object', properties: errorBase }
};

export const bearer = [{ bearerAuth: [] }];
export const success = ok({ success: { type: 'boolean' } });
