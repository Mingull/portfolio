import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const httpSrc = "../../packages/http/src";

// In dev, use the @mingull/http source (so its "@/" alias works and edits are instant) instead of dist.
const config = (phase: string): NextConfig => ({
	experimental: {
		agentUpgrade: "security",
	},
	allowedDevOrigins: ["192.168.178.33"],
	turbopack:
		phase === PHASE_DEVELOPMENT_SERVER ?
			{
				resolveAlias: {
					"@mingull/http": `${httpSrc}/index.ts`,
					"@mingull/http/next": `${httpSrc}/next/index.ts`,
				},
			}
		:	{},
});

export default config;
