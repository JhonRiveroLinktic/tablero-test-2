import type { PortalUser } from "$lib/portal-auth/types";

declare global {
	namespace App {
		interface Locals {
			user: PortalUser;
		}
	}
}

export {};
