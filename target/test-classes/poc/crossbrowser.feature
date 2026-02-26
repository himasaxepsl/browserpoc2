Feature: Cross Browser Test

Scenario:
  Given driver 'https://www.google.com'
  Then print driver.title
