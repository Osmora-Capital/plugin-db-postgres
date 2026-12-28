import { defineDatabaseDriver } from "@osmoramails/plugin-sdk";

export default defineDatabaseDriver({
	driver: "node-postgres",
	load: () => import("pg"),
});
