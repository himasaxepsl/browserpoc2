

	
	package poc;

import com.intuit.karate.junit5.Karate;

class firefoxRunner {

	    @Karate.Test
	    Karate testEdge() {
	        return Karate.run("firefox").relativeTo(getClass());
	    }
	}


