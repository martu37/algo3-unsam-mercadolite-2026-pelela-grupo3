import type { RouteDefinition } from "pelelajs";
import { Catalog } from "./src/catalog";
import { Login } from "./src/login";
import { ProductDetail } from "./src/product-detail";

export const routes: RouteDefinition[] = [
	{ path: "/", component: Login },
	{ path: "/catalog", component: Catalog },
	{ path: "/products/:id", component: ProductDetail },
	{ path: "*", component: Catalog },
];
