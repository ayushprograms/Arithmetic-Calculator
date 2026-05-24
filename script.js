function add() {
	var a = Number(document.getElementById("first")
		.value);
	var b = Number(document.getElementById("second")
		.value);
	var c = document.getElementById("result");
	var d = a + b;
	c.innerHTML = "Answer : " + d;
	return false;
}

function subtract() {
	var a = document.getElementById("first").value;
	var b = document.getElementById("second").value;
	var c = document.getElementById("result");
	var d = a - b;
	c.innerHTML = "Answer : " + d;
	return false;
}

function multiply() {
	var a = document.getElementById("first").value;
	var b = document.getElementById("second").value;
	var c = document.getElementById("result");
	var d = a * b;
	c.innerHTML = "Answer : " + d;
	return false;
}

function divide() {
	var a = document.getElementById("first").value;
	var b = document.getElementById("second").value;
	var c = document.getElementById("result");
	var d = a / b;
	c.innerHTML = "Answer : " + d;
	return false;
}

function reminder() {
	var a = document.getElementById("first").value;
	var b = document.getElementById("second").value;
	var c = document.getElementById("result");
	var d = a % b;
	c.innerHTML = "Answer : " + d;
	return false;
}

function resetCalc() {
	document.getElementById("first").value = "";
	document.getElementById("second").value = "";
	document.getElementById("result").innerHTML = "";
}