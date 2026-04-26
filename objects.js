//--------------simple object with 1 property and method
//---------------------literal Notation
let StopWatch = {}
StopWatch.currentTime = 12
StopWatch.tellTime =function(time){
    console.log(`The current time is ${time}`)
}

//StopWatch.tellTime(StopWatch.currentTime)

//-------------------------------------------------
const mouse = {}
mouse.color = 'black',
mouse.brand = 'dell',
mouse.buttons = 2

mouse.fly=function(){
    console.log('heloow')
}
mouse.display = function(color,time,price){
    console.log(`the color is ${mouse.color}, made by ${mouse.brand}`)
}
//invoke display function
//mouse.display()

//////////////////////////////////////////////
function CarFactory(make,model,age,color = 'white',){
	this.make = make,
	this.model = model,
	this.age = age,
	this.color = color
	this.honk=function(){
		console.log('beep beep!!')
	}
	this.carInfo = function(){
		console.log(`${car.make} is ${age} years old`)
	}
}

const civic = new CarFactory('Mini','cooper',4,'blue')
console.log(civic)


//----Array Destructuring

const arr = ['col1','col2','col3'];

const [text1,text2,text3] = arr;


class Name{
	constructor(fName,sName,dob,sex = 'unknown'){
		this.fIrstName = fName,
		this.Sname = sName,
		this.BDay = dob,
		this.sex = sex  
	}
	displayDetails(){

	}
}
console.log(text1)


const str = ' let this bee a test' 