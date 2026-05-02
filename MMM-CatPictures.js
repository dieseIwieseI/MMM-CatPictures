Module.register("MMM-CatPictures", {

  defaults: {
    apiKey: "",
    width: 300,
    height: 300,
    updateInterval: 60 * 1000, // 1 Minute
    animationSpeed: 1000,
    showBreedInfo: false,
  },

  start: function () {
    this.catImage = null;
    this.breedName = "";
    this.loaded = false;
    this.getCat();
    this.scheduleUpdate();
  },

  scheduleUpdate: function () {
    setInterval(() => {
      this.getCat();
    }, this.config.updateInterval);
  },

  getCat: function () {
    this.sendSocketNotification("GET_CAT", {
      apiKey: this.config.apiKey,
    });
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "CAT_RESULT") {
      this.catImage = payload.url;
      this.breedName = payload.breed || "";
      this.loaded = true;
      this.updateDom(this.config.animationSpeed);
    }
  },

  getDom: function () {
    const wrapper = document.createElement("div");
    wrapper.className = "mmm-catpictures-wrapper";

    if (!this.loaded) {
      wrapper.innerHTML = "Loading cat...";
      wrapper.className += " dimmed light small";
      return wrapper;
    }

    if (this.catImage) {
      const img = document.createElement("img");
      img.src = this.catImage;
      img.style.width = this.config.width + "px";
      img.style.height = this.config.height + "px";
      img.style.objectFit = "cover";
      img.className = "mmm-catpictures-img";
      wrapper.appendChild(img);

      if (this.config.showBreedInfo && this.breedName) {
        const label = document.createElement("div");
        label.className = "mmm-catpictures-breed";
        label.innerHTML = this.breedName;
        wrapper.appendChild(label);
      }
    }

    return wrapper;
  },

  getStyles: function () {
    return [this.file("css/MMM-CatPictures.css")];
  },
});
