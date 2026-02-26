@poc
Feature: Edge Browser Test

Scenario: Open Google Edge
* configure driver =
"""
{
  type: 'msedgedriver',
  executable: 'C:/Users/HHSAXE/eclipse-workspace-cloudwatch/browserpoc/drivers/msedgedriver.exe',
  webDriverSession: { capabilities: { browserName: 'edge' } }
}
"""

  * driver 'https://www.google.com'
  * print driver.title
  

    * driver 'https://www.google.com'
    
    # Wait for 5 seconds
    #* waitFor(5000)
    
    # Optional: take screenshot
    * screenshot
  

