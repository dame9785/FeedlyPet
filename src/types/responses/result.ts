export type FieldErrors = Record<string, string[]>;
export type Result<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: {
        code: string;
        message: string;
        fieldErrors?: FieldErrors;
      };
    };
