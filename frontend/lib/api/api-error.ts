export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly messages: string[],
  ) {
    super(messages.join(", "));
    this.name = "ApiError";
  }
}
