function calculate_BMI(){
    const height = document.getElementById("height").value
    const weight = document.getElementById("weight").value

    let heightInMeters = height / 100

    let bmi = weight / (heightInMeters * heightInMeters)

    let result = ""

    if(bmi < 18.5){
        result = "You are under weight!"
    }

    else if(bmi >= 18.5 && bmi <= 24.9){
        result = "You are normal weight!"
    }

    else if(bmi >= 25 && bmi <= 30){
        result = "You are normal weight, optionally weight!"
    }

    else if(bmi >= 30 && bmi <= 29.9){
        result = "You are over weight!"
    }

    else{
        result = "You are extremely over weight!"
    }

    document.getElementById("para").innerText = result;
        
}




