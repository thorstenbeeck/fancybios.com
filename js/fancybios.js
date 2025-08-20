	function getJobTitle() {

		var jobtitles = new Array("3D Artist and ",
		"Art Director and ",
		"Creative Director and ",
		"Designer and ",
		"Developer and ",
		"Front-end Designer and ",
		"Front-end Developer and ",
		"Front-end Engineer and ",
		"Graphic Designer and ",
		"Illustrator and ",
		"Logo Designer and ",
		"Motion Designer and ",
		"Product Designer and ",
		"UI Architect and ",
		"UX Architect and ",
		"UI Designer and ",
		"UX Designer and ",
		"Visual Designer and ",
		"Web Designer and ",
		"Web Developer and ");

		var randomChoice = Math.floor(Math.random()* jobtitles.length)

		$("#thejobtitle").html(jobtitles[randomChoice]);

	}

	function getAdjective() {

		var adjectives = new Array("Advanced ",
		"Amateur ",
		"Ambitious ",
		"Aspiring ",
		"Average ",
		"Common ",
		"Daily ",
		"Experienced ",
		"Occasional ",
		"Passionate ", 
		"Professional ",
		"Wannabe ");

		var randomChoice = Math.floor(Math.random()* adjectives.length)

		$("#theadjective").html(adjectives[randomChoice]);

	}

	function getPrivateTitle() {

		var privatetitles = new Array("Avocado Destroyer.",
		"Bacon Devourer.",
		"Balcony Gardener.",
		"Beer Jedi.",
		"Cake Thrower.",
		"Cat Admirer.",
		"Chocoholic.",
		"Coffee Cup Holder.",
		"Coffee Drinker.",
		"Couch Coach.",
		"Dog Entertainer.",
		"Hedgehog Tickler.",
		"High Five Giver.",
		"Hot Dog Eater.",
		"Ice Cream Annihilator.",
		"Nap Lover.",
		"Pancake Flipper.",
		"Pixel Slaughterer.",
		"Pizza Slicer.",
		"Stereo Operator.",
		"Toast Enthusiast.",
		"Tomatoe Squisher.",
		"Web Surfer.");

		var randomChoice = Math.floor(Math.random()* privatetitles.length)

		$("#theprivatetitle").html(privatetitles[randomChoice]);

	}