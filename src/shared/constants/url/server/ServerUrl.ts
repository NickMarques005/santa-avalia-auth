import { env } from "@/shared/config/env";

export const serverUrl = env.server.url;
const apiRoute = env.server.apiRoute;
export const fullApiServerUrl = `${serverUrl}${apiRoute}`;
