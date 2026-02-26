

	
	package poc;

import com.intuit.karate.junit5.Karate;

class EdgeRunnerTest {

	    @Karate.Test
	    Karate testEdge() {
	        return Karate.run("edge").relativeTo(getClass());
	    }
	}


