	package poc;

import com.intuit.karate.junit5.Karate;

public class CrossBrowserTest {

    @Karate.Test
    Karate testChrome() {
        System.setProperty("browser", "chrome");  // change here
        return Karate.run("crossbrowser").relativeTo(getClass());
    }
}
