// /visits.json goes through the site's own domain so ad blockers that bar
// goatcounter.com still let the visit counter load. Everything else is assets.
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/visits.json") {
      return fetch("https://naygo.goatcounter.com/counter/TOTAL.json");
    }
    return env.ASSETS.fetch(request);
  },
};
