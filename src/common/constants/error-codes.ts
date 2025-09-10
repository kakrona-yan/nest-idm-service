export class AppErrorCode {
  static readonly INTERNAL_SYSTEM_ERROR = { code: 'E-0001', message: 'Internal system error.' };
  static readonly VALIDATION_ERROR = { code: 'E-0002', message: 'Validation error.' };
  static readonly NOT_FOUND = { code: 'E-0003', message: 'Resource not found.' };
  static readonly CONFLICT = { code: 'E-0004', message: 'Conflict.' };
  static readonly UNAUTHORIZED = { code: 'E-0005', message: 'Unauthorized.' };
}

export class AppSuccessCode {
  static readonly SUCCESS = { code: 'S-0001', message: 'Succeeded' };
}
