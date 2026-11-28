
export default {
  basePath: "/e-commerce/dist/ricambi-pesanti/browser",
  allowedHosts: [],
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    "": () => import('./main.server.mjs')
  },
};
