export function renderPage(res, pageView, data = {}) {
  res.app.render(pageView, data, (err, pageHtml) => {
    if (err) {
      console.error("PAGE RENDER ERROR:", err);
      return res.status(500).send("Page render error: " + err.message);
    }

    res.render("layout", { ...data, body: pageHtml }, (err2, fullHtml) => {
      if (err2) {
        console.error("LAYOUT RENDER ERROR:", err2);
        return res.status(500).send("Layout render error: " + err2.message);
      }

      res.send(fullHtml);
    });
  });
}