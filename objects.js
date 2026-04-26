
// class MultiPerson {
//   constructor(name, age, sex, dob){ 
//     this.name = name;
//     this.age = age;
//     this.sex = sex;
//     this.dob = dob;
//     this.date = new Date()
//   }
// }
// const a = new MultiPerson('peter',23,'male', '23/02/2332')
// ////console.log(p.getSummary());
// console.log(a.date)



//simple object with 1 property and method
//literal Notation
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
function CarFactory(make,model,age,color){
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

const civic = new CarFactory('Mini','cooper',4)

console.log(civic)