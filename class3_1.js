const fs = require("fs");
//impordime oma kuupأ¤eva mooduli
const dateEt = require("./src/dateTimeET");
const textRef = "txt/vanasonad.txt";

function pickOneSentence(rawText){
	//jagan teksti ";" jأ¤rgi massiiviks, listiks
	let oldWisdomList = rawText.split(";");
	//console.log(oldWisdomList);
	//let wisdomCount = oldWisdomList.length;
	//console.log(wisdomCount);
	//loosin ja vأ¤ljastan أ¼he vanasأµna
	let wisdomOfTheDay = oldWisdomList[Math.round(Math.random() * (oldWisdomList.length - 1))];
	console.log(wisdomOfTheDay);
}

function readTextFile(){
	fs.readFile(textRef, "utf8", (err, data)=>{
		if(err){
			console.log(err);
		} else {
			//console.log(data);
			pickOneSentence(data);
		}
	});
}

console.log("Tأ¤na on " + dateEt.weekDay() + " " + dateEt.fullDate());
console.log("Kell on " + dateEt.fullTime());
console.log("On " + dateEt.partOfDay());
console.log("Tأ¤nane vanasأµna on:");
readTextFile();