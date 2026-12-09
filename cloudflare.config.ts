import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "olmapkit",
		compatibilityDate: "2026-09-25",
		workersDev: true,
		domains: [
			"olmapkit.hfps.dev",
		],
	},
});
