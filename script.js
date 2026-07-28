function getWeather(){

let city=document.getElementById("city").value.toLowerCase();

let weatherData={

chennai:{
temp:"33°C",
humidity:"70%",
condition:"Sunny ☀"
},

delhi:{
temp:"38°C",
humidity:"45%",
condition:"Hot 🌞"
},

mumbai:{
temp:"30°C",
humidity:"85%",
condition:"Cloudy ☁"
},

hyderabad:{
temp:"31°C",
humidity:"60%",
condition:"Rainy 🌧"
},

bangalore:{
temp:"27°C",
humidity:"55%",
condition:"Pleasant 🌤"
}

};

if(weatherData[city]){

document.getElementById("weatherResult").innerHTML=`

<h2>${city.toUpperCase()}</h2>

<p>🌡 Temperature : ${weatherData[city].temp}</p>

<p>💧 Humidity : ${weatherData[city].humidity}</p>

<p>☁ Condition : ${weatherData[city].condition}</p>

`;

}
else{

document.getElementById("weatherResult").innerHTML="<h3>City not found!</h3>";

}

}