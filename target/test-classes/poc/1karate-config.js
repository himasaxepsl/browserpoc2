function fn() {

  karate.log("******** karate-config.js LOADED ********");

  var config = {};
  var browser = java.lang.System.getProperty("browser");

  karate.log("Browser system property:", browser);

  if (browser != null && browser.equals("firefox")) {

      var projectPath = java.lang.System.getProperty("user.dir");
      var geckoPath = projectPath + "/drivers/geckodriver.exe";

      karate.log("Using GeckoDriver at:", geckoPath);

      karate.configure('driver', {
          type: 'geckodriver',
          executable: geckoPath
      });
  }

  return config;
}
