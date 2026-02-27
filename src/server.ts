import { startWebServer } from "./transports/http.js";
import type { TransportConfig } from "./transports/types.js";


export async function startSdkServer(transport: TransportConfig) {
  if (transport.type === "http") {
    return startHttp(transport)
  }
}

export async function startHttp(transport: TransportConfig) {
  return startWebServer(transport.port || 3009)
}
