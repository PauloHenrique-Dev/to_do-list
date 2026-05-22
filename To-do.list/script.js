//recolher os dados da imput//

function selectElement(){
const seletor = document.getElementById('myUL')


seletor.addEventListener("click", function(event)  {
 const li = event.target.closest("li")
 if(li) {li.classList.toggle("checked")}     

});
 
}

function newElement() { 
  const inputElement = document.getElementById("myInput");
     const li = document.createElement('li');
     const ul = document.getElementById('myUL'); 
     const input = inputElement.value;
     

   if (input === "") {
  alert("Digite algo!");
  
  return;
   }
    
    li.innerText = input 
    ul.appendChild(li)
    document.getElementById("myInput").value = "";
    console.log(li)

}
function DeleteElement(){
const seletor = document.getElementById('myUL')


seletor.addEventListener("click", function(event)  {
 const close = event.target.closest(".close")
 
 if(close) {const li = close.closest("li") 
  li.remove()}     

});
}
selectElement()
DeleteElement()




