import {useEffect, useState} from 'react';


function Ultrasonic(){
    const [reading, setReading]= useState(Math.floor(Math.random() * 400));

    const refreshReading=() => {
       const randomReading = Math.floor(Math.random() * 400);
       setReading(randomReading);
    }
    const getColorClass = (reading) => {
    if (reading < 100) return 'low';
    if (reading < 250) return 'medium';
    else return 'high';
};

useEffect(() => {
    const interval= setInterval(refreshReading,2000)
    return() => clearInterval(interval);
},[]);


    return(
<>
    <header> Your sensor reading </header>
    <p className={`reading ${getColorClass(reading)}`}>{reading} cm</p>
    <button onClick={refreshReading} className='inButtons'>Refresh Reading</button>
    <hr/>
    
 
</>
    );
}
export default Ultrasonic;