const inputSlider=document.querySelector("[data-lengthSlider]");
const lengthDisplay=document.querySelector("[data-lengthNumber]");
const passwordDisplay=document.querySelector("[data-passwordDisplay]");
const copyBtn=document.querySelector("[data-copy]");
const copyMsg=document.querySelector("[data-copyMsg]");
const uppercaseCheck=document.querySelector("#uppercase");
const lowercaseCheck=document.querySelector("#lowercase");
const numbersCheck=document.querySelector("#Number");
const symbolsCheck=document.querySelector("#symbols");
const indicator=document.querySelector("[data-indicator]");
const generateBtn=document.querySelector(".generateButton");
const allCheckBox=document.querySelectorAll("input[type=checkbox]");
const symbols='~`!@#$%^&*()_+-=|\}{][:;"?/>.<';
let password="";
let passwordLength=10;
let checkCount=0;
handleSlider();
//set strength circle color to grey
setIndicator("#ccc");

//set password length
function handleSlider() {
    inputSlider.value=passwordLength;
    lengthDisplay.innerText=passwordLength;
    const min=inputSlider.min;
    const max=inputSlider.max;
    inputSlider.style.backgroundSize=((passwordLength-min)*100/(max-min)+ "% 100%");
}
console.log("A");
function setIndicator(color) {
    indicator.style.backgroundColor=color;
    indicator.style.boxShadow='0px 0px 12px 1px ${color}';
}
console.log("B");
function getRndInteger(min,max) {
    return Math.floor(Math.random()*(max-min))+min;
}
console.log("C");
function generateRandomNumber() {
    return getRndInteger(0,9);
}
console.log("D");
function generateLowerCase() {
    return String.fromCharCode(getRndInteger(97,123));
}
console.log("E");
function generateUpperCase() {
    return String.fromCharCode(getRndInteger(65,91));
}
console.log("F");
function generateSymbol() {
    const randNum=getRndInteger(0,symbols.length);
    return symbols.charAt(randNum);
}
console.log("G");
function calcStrength() {
    let hasUpper=false;
    let hasLower=false;
    let hasNum=false;
    let hasSym=false;
    if(uppercaseCheck.checked) hasUpper=true;
    if(lowercaseCheck.checked) hasLower=true;
    if(numbersCheck.checked) hasNum=true;
    if(symbolsCheck.checked) hasSym=true;
    if(hasUpper && hasLower && (hasNum||hasSym) && passwordLength>=8) {
        setIndicator("#0f0");
    }
    else if ((hasLower||hasUpper)&&(hasNum||hasSym)&&passwordLength>=6) {
        setIndicator("#ff0");
    }
    else{
        setIndicator("#f00");
    }
}
console.log("H");
async function copyContent() {
    try{
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText="Copied";
    }
    catch(e){
        copyMsg.innerText="Failed";
    }
    copyMsg.classList.add("active");
    setTimeout( () =>{
        copyMsg.classList.remove("active");
    },2000);
}
console.log("I");
function shufflePassword(array) {
    //Fisher Yates Method
    for(let i=array.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        const temp=array[i];
        array[i]=array[j];
        array[j]=temp;
    }
    let str="";
    array.forEach((el)=>(str+=el));
    return str;

}
console.log("J");
function handleCheckBoxChange() {
    checkCount=0;
    allCheckBox.forEach((checkbox)=>{
        if(checkbox.checked)
            checkCount++;
    })
    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handleSlider();
    }
}
console.log("K");
allCheckBox.forEach((checkbox)=>{
    checkbox.addEventListener('change',handleCheckBoxChange);
})
console.log("L");
inputSlider.addEventListener('input',(e)=>{
    passwordLength=e.target.value;
    handleSlider();
})
console.log("M");
copyBtn.addEventListener('click',()=>{
    if(passwordDisplay.value){
        copyContent();     
    }   
})
console.log("N");
generateBtn.addEventListener('click',()=> {
    //none of the checkbox is selected
    if(checkCount==0)
        return;

    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handleSlider();
    }
    //let's start the journey to find a new password
    password="";
   // if(uppercaseCheck.checked){
     //   password+=generateUpperCase();
    //}
    //if(lowercaseCheck.checked){
    //    password+=generateLpperCase();
    //}
    //if(numbersCheck.checked){
    //    password+=generateRandomNumber();
    //}
    //if(symbolsCheck.checked){
     //   password+=generateSymbol();
    //}
    let funcArr=[];
    if(uppercaseCheck.checked)
        funcArr.push(generateUpperCase);
    if(lowercaseCheck.checked)
        funcArr.push(generateLowerCase);
    if(numbersCheck.checked)
        funcArr.push(generateRandomNumber);
    if(symbolsCheck.checked)
        funcArr.push(generateSymbol);
    //compulsory addition
    for(let i=0;i<funcArr.length;i++){
        password+=funcArr[i]();
    } 
    //remaining addition
    for(let i=0;i<passwordLength-funcArr.length;i++) {
        let randIndex=getRndInteger(0,funcArr.length);
        password+=funcArr[randIndex]();
    }
    password=shufflePassword(Array.from(password));
    passwordDisplay.value=password;
    calcStrength();
});
