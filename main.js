//console.log('node this is working')

// const data = function(){
//     const data = fetch('/api/books?q=shakespeare&page_size=10')
//         .then(res => res.json)
//         .then(data=> console.log(data))
// }



    // const data = fetch('https://openlibrary.org//search.json?q=harry%20potter&fields=*,availability&limit=1')
    //     .then(res => res.json())
    // //.then(data=> console.log(data.q))
    //     .then(data=> console.log(data.docs))

// const person = {
//     name: 'johm',
//     age: 15,
//     sex: 'm'
// }




class MultiPerson {
  constructor(name, age, sex, dob) {
    this.name = name;
    this.age = age;
    this.sex = sex;
    this.dob = dob;
  }
}


class School extends MultiPerson{
  constructor(name,age,sex,dob,school){
  super(name,age,sex,dob) 
    this.school = school;
  }
}


const charlie = new MultiPerson('charlie',5,'f',`23/02/1988`,'essex')



console.log(School.school)

//const update = {name,age,DOB} = person
//update.DOB = '23/02/1988'

//console.log(person.DOB)
//console.log(update)

//let bob = new person('bob', 23, 'F', '11/22/20045')

//console.log(bob)

