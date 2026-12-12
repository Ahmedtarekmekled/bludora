import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { publicRoutes, render } from "../dist-ssr/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
for (const route of [...publicRoutes, "/404.html"]) {
  const { head, html } = render(route);
  const description = head.match(/name="description" content="([^"]*)"/)?.[1];
  if (!description || description.length < 140 || description.length > 160) {
    throw new Error(`Expected a 140 to 160 character description for ${route}`);
  }
  const output = route === "/404.html" ? "dist/404.html" : join("dist", route, "index.html");
  const document = template.replace("<!--route-head-->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-route="${route}">${html}</div>`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, document);
}
console.log(`Prerendered ${publicRoutes.length} public routes and 404.html`);
