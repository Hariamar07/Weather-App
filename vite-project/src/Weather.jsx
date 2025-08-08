import { useState } from "react";
import axios from "axios";

function Weather() 
{
    const [city,setcity] = useState("")
    const [wth,setwth] = useState("")
    const [temp,settemp] = useState("")
    const [des,setdes] = useState ("")

    function handlecity(evt){
        setcity(evt.target.value)

    }

    function getweather(){
        var weatherdata = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=77bbf94381eb94fbd3e7e87c03c35a89`)
        weatherdata.then(function(success){
            console.log(success.data)
            setwth(success.data.weather[0].main)
            settemp(success.data.main.temp)
            setdes(success.data.weather[0].description)
        })
    }


    return (
        <div className="bg-black w-auto h-96 justify-center align-middle text-white p-7 ">

            <div className="justify-center bg-green-500 w-2/3 h-64 p-10 ml-48 rounded-md mt-10 text-black">
                <h1 className="font-bold text-xl">Weather Report</h1>
                <p>I can give you a weather report about your City</p>
                <input onChange={handlecity} placeholder="Enter your City" className="rounded-md mt-2 p-1"></input>
                <br></br>
                <button onClick={getweather} className="bg-black text-white rounded-md mt-2 p-1">Get Report</button>
                <p className="font-semibold">Weather:{wth}</p>
                <p className="font-semibold">Temperature:{temp}</p>
                <p className="font-semibold">Description:{des}</p>
            </div>



        </div>
    )
}

export default Weather;