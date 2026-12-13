function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Read it to me')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
