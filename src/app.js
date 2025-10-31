import express from "express";
import routerProduct from "./routers/product/product.js";
import routerUser from "./routers/user/user.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());
app.use(routerProduct);
app.use(routerUser);

export default app;
