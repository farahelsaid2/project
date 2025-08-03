import { useNavigate } from 'react-router-dom';


function Home (){

const navigate = useNavigate ();
const goToUltrasonic = () => {navigate('/Ultrasonic')};
    return(
<>
<div>
    <header> Connect your sensor and check your readings </header>
    <hr/>
    <a href="/ultrasonic"><button className='buttons'>Ultrasonic</button></a>
    </div>
</>
);
}
export default Home;