export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  public context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const simpleContext = JSON.stringify({
      operation: context.operation,
      path: context.path,
    });
    super(
      `Firestore operation denied. Operation: ${context.operation}, Path: ${context.path}. Check your security rules.`
    );
    this.name = 'FirestorePermissionError';
    this.context = context;

    // This is for environments that support it (e.g., V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, FirestorePermissionError);
    }
  }

  public toSimpleObject() {
    return {
      name: this.name,
      message: this.message,
      context: this.context,
    };
  }
}
