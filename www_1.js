const http = require("http");
const dateEt = require("./src/dateTimeET");
const pageHead = '<!DOCTYPE html>\n<html lang="et">/n<head>\n\t<meta charset="utf-8">\n\t<title>Maik Hellamaa</title>\n</head>\n<body>';
const pageBody = '\t<h1>Maik Hellamaa</h1>\n\t<p>See leht on loodud veebiprogrammeerimise kursusel<a href="https://www.tlu.ee"> tlüs ning muudetud kodus läbi tunneli :)</a></p>\n\t<hr>';
const pageFoot = '\n</body>\n</html>';

http.createServer(function(req, res){
	res.writeHead(200, {"Content-type": "text/html"});
	res.write("Ongi nii!");
	res.write(pageHead);
	res.write(pageBody);
	res.write("<p> täna on " + dateEt.weekDay() + ". </p>");
	res.write(pageFoot);
	return res.end();
}).listen(5105);