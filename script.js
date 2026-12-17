class Car {
	constructor(make,model){
		this.make =make;
		this.make = model;
		this.getMakeModel=getMakeModel;
		this.getTopSpeed = getTopSpeed ;
		
	}
}
getMakeMdel(){
 console.log((this.getMakeModel()));
}

class SportsCar extends Car {
	constroctor(make, model, topSpeed){
		this.topSpeed = topSpeed;
}
}

getTopSpeed(){
console.log(this.getTopSpeed());
}
const winddow = new Car("Toyota"," Corolla")
const window = new SportsCar ("Toyota"," Corolla", 200)
getMakeModel()
getTopSpeed()


// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;
