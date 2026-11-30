import type { ApiResponse, ErrorCodeKey, JsonApi, SuccessCodeKey } from "@/core/types";
import { NextResponse } from "next/server";

export const toNextResponse = <S extends SuccessCodeKey | ErrorCodeKey, T extends JsonApi = JsonApi>(res: ApiResponse<S, T>) => NextResponse.json(res, { status: res.status });

export const json = toNextResponse;
