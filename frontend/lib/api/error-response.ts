import "server-only";

import { NextResponse } from "next/server";
import { ApiError } from "./api-error";

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof ApiError) {
    const status = error.statusCode;

    return NextResponse.json(
      {
        statusCode: status,
        message:
          status >= 500 ? ["An unexpected error occurred"] : error.messages,
      },
      { status },
    );
  }

  if (error instanceof SyntaxError) {
    return NextResponse.json(
      {
        statusCode: 400,
        message: ["Invalid JSON request"],
      },
      { status: 400 },
    );
  }

  console.error("Unexpected authentication request failure");

  return NextResponse.json(
    {
      statusCode: 500,
      message: ["An unexpected error occurred"],
    },
    { status: 500 },
  );
}
