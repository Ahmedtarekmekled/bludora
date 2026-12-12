import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";

export { publicRoutes } from "./data/routes";
export { site } from "./data/site";

export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}><App /></StaticRouter>
    </HelmetProvider>
  );
  const helmet = context.helmet!;
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map(tag => tag.toString()).join("\n    ");
  return { head, html };
}
