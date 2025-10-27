var button = document.getElementById("enter");
var input = document.getElementById("userinput");
var ul = document.querySelector("ul");
var list = document.querySelectorAll("li");

function inputLength() {
	return input.value.length;
}

function complete(e){
 if (e.target.tagName === "LI") {
        e.target.classList.toggle("done");
}
}

ul.addEventListener("click", complete);

list.forEach(item => {
    var dltBtn = document.createElement("button");
    dltBtn.textContent = 'Delete';
    item.appendChild(dltBtn);
    dltBtn.style.margin = "10px";
    dltBtn.style.color = "red";
    dltBtn.addEventListener('click', function(){
    	var itemsToDelete = this.parentElement;
    	itemsToDelete.remove();
    })
});




function createListElement() {
	var li = document.createElement("li");
	li.appendChild(document.createTextNode(input.value));
	var dltBtn = document.createElement("button");
    dltBtn.textContent = 'Delete';
    dltBtn.style.margin = "10px";
    dltBtn.style.color = "red";
    li.appendChild(dltBtn);
    dltBtn.addEventListener('click', function() {
        // 'this' refers to the button. parentElement is the <li>.
        this.parentElement.remove();
    });
	ul.appendChild(li);
	input.value = "";
}


function addListAfterClick() {
	if (inputLength() > 0) {
		createListElement();
	}
}

function addListAfterKeypress(event) {
	if (inputLength() > 0 && event.keyCode === 13) {
		createListElement();
	}
}

button.addEventListener("click", addListAfterClick);

input.addEventListener("keypress", addListAfterKeypress);