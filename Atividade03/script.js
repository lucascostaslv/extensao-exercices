const containerCountClick = document.querySelector(".count-click");
const containerDynamicText = document.querySelector(".dynamic-text")
const containerCountChar = document.querySelector(".count-char");
const containerAddItens = document.querySelector(".add-itens");

const resetButton = document.querySelector("#reset-button");

//Será usada para redefinir no futuro
function startEvents(){
    countClickResult.textContent = 0;

    dynamicTextResult.textContent = "";
    
    dynamicCountResult.textContent = "";

    inputDynamicCount.value = "";
    containerResult.innerHTML = "";
    inputDynamicText.value = "";
}

// Exercicio 01
const addClickButton = document.getElementById("add-counter");
const removeClickButton = document.getElementById("remove-counter");
const countClickResult = document.getElementById("click-count-result");

addClickButton.onclick = function(){
    let actualNum = Number(countClickResult.textContent);
    actualNum += 1

    countClickResult.textContent = actualNum;
}

removeClickButton.onclick = function(){
    let actualNum = Number(countClickResult.textContent);
    if(actualNum == 0){
        window.alert("Valor já está em zero.")
    } else {
        actualNum -= 1;
    }
    
    countClickResult.textContent = actualNum;
}

//Exercicio 02
const inputDynamicText = document.getElementById("add-dynamic");
const addTextButton = document.getElementById("send-text");
const dynamicTextResult = document.getElementById("dynamic-text-result");

dynamicTextResult.style = "white-space: pre-line;";

addTextButton.onclick = function(){
    if(dynamicTextResult.textContent.length != 0)
        dynamicTextResult.textContent += "\n";

    dynamicTextResult.textContent += inputDynamicText.value;
    inputDynamicText.value = "";
}

//Exercício 03
const inputDynamicCount = document.getElementById("count-dynamic");
const dynamicCountResult = document.getElementById("count-dynamic-result");

inputDynamicCount.addEventListener("input", function() {
    dynamicCountResult.textContent = inputDynamicCount.value.length;
});

//Exercicio 04
const selectedItem = document.getElementById("select-elements");
const containerResult = document.getElementById("container-result");
const generateItemButton = document.getElementById("generate-item");

generateItemButton.onclick = function(){
    const generatedElement = document.createElement(selectedItem.value)

    if(selectedItem.value == "ul" || selectedItem.value == "ol"){
        for(let i=0;i<5;i++){
            let item = document.createElement("li");
            item.textContent = "Item" + i;

            generatedElement.appendChild(item);
        }
    }

    if(selectedItem.value == "img"){
        generatedElement.src = "https://sabores-new.s3.amazonaws.com/public/2025/01/COXINHA-scaled.jpg";
    }

    if(selectedItem.value == "h1"){
        generatedElement.textContent = "Título Insano";
    }

    if(containerResult.children.length > 0)
        containerResult.innerHTML = "";

    containerResult.appendChild(generatedElement);
}


//Exercício 05
resetButton.onclick = function(){
    window.alert("Resetado.");
    startEvents();
}

startEvents();
