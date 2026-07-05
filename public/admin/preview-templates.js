// Live preview pane for the product collections, so editors can see the
// name/photo/specs they're editing instead of a blank default preview.
// Defensive by design: if Sveltia's preview API isn't ready yet (script
// load order) or differs from what's documented, this quietly gives up —
// a missing preview never blocks editing, saving, or publishing.
(function () {
  function registerProductPreview() {
    if (typeof CMS === "undefined" || typeof createClass === "undefined" || typeof h === "undefined") {
      return false;
    }

    try {
      var ProductPreview = createClass({
        render: function () {
          var entry = this.props.entry;
          var widgetFor = this.props.widgetFor;
          var get = function (field) {
            return entry.getIn(["data", field]);
          };

          var name = get("name") || "";
          var category = get("category") || "";
          var shortDescription = get("shortDescription") || "";
          var featured = get("featured");

          return h(
            "div",
            { style: { fontFamily: "sans-serif", padding: "24px", maxWidth: "640px" } },
            h("h1", { style: { margin: "0 0 4px", fontSize: "22px" } }, name),
            h(
              "p",
              {
                style: {
                  color: "#5a6570",
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  margin: "0 0 12px",
                },
              },
              category
            ),
            featured
              ? h(
                  "span",
                  {
                    style: {
                      display: "inline-block",
                      background: "#006098",
                      color: "#fff",
                      fontSize: "12px",
                      padding: "2px 10px",
                      borderRadius: "999px",
                      marginBottom: "12px",
                    },
                  },
                  "★ Featured / Tavsiya etilgan"
                )
              : null,
            h("p", { style: { fontSize: "15px", lineHeight: 1.5 } }, shortDescription),
            h("h3", { style: { marginTop: "20px" } }, "Asosiy rasm / Главное фото"),
            widgetFor("mainImage"),
            h("h3", {}, "Galereya / Галерея"),
            widgetFor("galleryImages"),
            h("h3", {}, "Texnik xususiyatlari / Характеристики"),
            widgetFor("specs"),
            h("h3", {}, "To‘liq tavsif / Описание"),
            widgetFor("body")
          );
        },
      });

      CMS.registerPreviewTemplate("products_uz", ProductPreview);
      CMS.registerPreviewTemplate("products_ru", ProductPreview);
      return true;
    } catch (err) {
      // Never let a preview API mismatch break the admin panel.
      return true;
    }
  }

  if (!registerProductPreview()) {
    var attempts = 0;
    var interval = setInterval(function () {
      attempts += 1;
      if (registerProductPreview() || attempts > 20) {
        clearInterval(interval);
      }
    }, 250);
  }
})();
