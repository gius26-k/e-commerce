
export default {
  basePath: "/e-commerce",
  allowedHosts: [],
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    "": () => import('./main.server.mjs')
  },
};
