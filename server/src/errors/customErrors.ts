export class CustomError extends Error {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 500,
    public field?: string,
    public value?: string
  ) {
    super(message);
    this.code = code;
    Object.setPrototypeOf(this, CustomError.prototype);
  }
}

export class ValidationError extends CustomError {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 422,
    public field?: string,
    public value?: string
  ) {
    super(message, path, code, field, value);
    this.code = code;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
export class BadrequestError extends CustomError {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 400,
    public field?: string,
    public value?: string
  ) {
    super(message, path, code, field, value);
    this.code = code;
    Object.setPrototypeOf(this, BadrequestError.prototype);
  }
}
export class AuthenticationError extends CustomError {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 401,
    public field?: string,
    public value?: string
  ) {
    super(message, path, code, field, value);
    this.code = code;
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}
export class AuthorizationError extends CustomError {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 403,
    public field?: string,
    public value?: string
  ) {
    super(message, path, code, field, value);
    this.code = code;
    Object.setPrototypeOf(this, AuthorizationError.prototype);
  }
}

export class NotfoundError extends CustomError {
  constructor(
    public message: string,
    public path?: string,
    public code: number = 404,
    public field?: string,
    public value?: string
  ) {
    super(message, path, code, field, value);
    this.code = code;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
