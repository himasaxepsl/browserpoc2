function fn() {

  var config = {};
  var browser = karate.properties['browser'];

  if (!browser) browser = 'chrome';

  karate.log('Selected Browser:', browser);

  var driverPath = karate.properties['user.dir'] + '/drivers/';

  if (browser == 'chrome') {
    karate.configure('driver', {
      type: 'chromedriver',
      executable: driverPath + 'chromedriver.exe'
    });
  }


  else if (browser == 'edge') {
    karate.configure('driver', {
      type: 'msedgedriver',
      executable: driverPath + 'msedgedriver.exe',
      webDriverSession: {
        capabilities: {
          alwaysMatch: {
            browserName: "MicrosoftEdge",
            "ms:edgeOptions": {}
          }
        }
      }
    });
  }

  else if (browser == 'firefox') {
    karate.configure('driver', {
      type: 'geckodriver',
      executable: driverPath + 'geckodriver.exe'
    });
  }

  return config;
}
