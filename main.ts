import "./styles.css";
import "./maquetacion/header.css";
import "./maquetacion/catalog.css";
import "./maquetacion/login.css";
import "./maquetacion/badges.css";
import "./maquetacion/button.css";
import "./maquetacion/make-order.css";
import "./maquetacion/my-orders.css";
import "./maquetacion/order-summary.css";
import "./maquetacion/product-detail.css";
import "./maquetacion/reviews.css";
import { router } from "pelelajs";
import { routes } from "./routes";

import "virtual:pelela-auto-register";

const root: HTMLElement = document.getElementById("app") ?? document.body;
router.start(root, routes);
