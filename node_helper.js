const NodeHelper = require("node_helper");
const https = require("https");

module.exports = NodeHelper.create({
  start: function () {
    console.log("MMM-CatPictures helper started.");
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "GET_CAT") {
      this.fetchCat(payload.apiKey);
    }
  },

  fetchCat: function (apiKey) {
    const options = {
      hostname: "api.thecatapi.com",
      path: "/v1/images/search?limit=1&has_breeds=1",
      headers: {
        "x-api-key": apiKey,
      },
    };

    https.get(options, (res) => {
      let raw = "";
      res.on("data", (chunk) => { raw += chunk; });
      res.on("end", () => {
        try {
          const data = JSON.parse(raw);
          if (data && data.length > 0) {
            const item = data[0];
            const breed =
              item.breeds && item.breeds.length > 0
                ? item.breeds[0].name
                : "";
            this.sendSocketNotification("CAT_RESULT", {
              url: item.url,
              breed: breed,
            });
          }
        } catch (err) {
          console.error("MMM-CatPictures parse error:", err);
        }
      });
    }).on("error", (err) => {
      console.error("MMM-CatPictures request error:", err);
    });
  },
});
