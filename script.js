const button = document.querySelectorAll("button")

let toCalculate="";

const input = document.getElementById("input")

const back = document.getElementById("back")
back.addEventListener("click",()=>{
    let pre=toCalculate.slice(0,-1)
    toCalculate = pre
})

button.forEach(e=>{
    e.addEventListener("click",()=>{
        const text = e.textContent

        if(text === '='){
            try{
                toCalculate = eval(toCalculate).toString()
                input.value = toCalculate;
            }
            catch{
                toCalculate=""
                input.value="Error"
            }
        }
        else if(text === 'c'){
            input.value=""
            toCalculate=""
        }
        else{
            toCalculate+=text
            input.value=toCalculate
        }
    })
    

})