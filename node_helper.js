const NodeHelper = require("node_helper");
const fetch = require("node-fetch");

module.exports = NodeHelper.create({
  start: function () {
    console.log("MMM-CatPictures helper started.");
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "GET_CAT") {
      this.fetchCat(payload.apiKey);
    }
  },

  fetchCat: async function (apiKey) {
    try {
      const url = "https://api.thecatapi.com/v1/images/search?limit=1&has_breeds=1";
      const response = await fetch(url, {
        headers: {
          "x-api-key": apiKey,
        },
      });

      const data = await response.json();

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
      console.error("MMM-CatPictures fetch error:", err);
    }
  },
});
