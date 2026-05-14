//lITARTAL MOTAION
const car = {}
	car.make = 'Honda',
	car.model = 'jazz',
	car.year = 2009

	car.go = function(){
		console.log(`${this.make} ${this.model} is starting`)
	}

car.go()


const streetFighter = {
	name: 'Ryu',
	sName: 'Hanzon',
	age: 34,
	sMove: ['hadoken','shruken','spin kick'],

	taunt: function(){
		console.log('f u')
	},

	display: function(){
		console.log(`take my ${this.sMove[0]} and ${this.sMove[1]}`)
	}
}

streetFighter.taunt()
streetFighter.display()