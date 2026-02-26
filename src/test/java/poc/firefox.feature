@firepoc
Feature: Open Google in Firefox

Scenario: Launch Google and print title

* configure driver =
"""
{
  type: 'geckodriver',
  executable: 'C:/Users/HHSAXE/eclipse-workspace-cloudwatch/browserpoc/drivers/geckodriver.exe',
  binary: 'C:/Program Files/Mozilla Firefox/firefox.exe'
}
"""


Given driver 'https://www.google.com'
Then print driver.title
