import { createServer } from "@strapi/strapi";
import { createRequestListener } from "@miniflare/http-server";

const strapi = await createServer({
  dir: process.cwd(),
});

await strapi.start();

export default createRequestListener();
