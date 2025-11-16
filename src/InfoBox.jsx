import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}) {
    const INIT_URL = "https://media.istockphoto.com/id/2199588526/photo/bangkok-skyline-fading-into-heavy-smog-during-sunset.webp?a=1&b=1&s=612x612&w=0&k=20&c=cHjxmzx0sMe1RpwxAWmCcM7DPF15_E5X3U4aJEr-cWE=";

    const HOT_URL = "https://images.unsplash.com/photo-1676138394972-1ec4ee379bbc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SG90JTIwd2VhdGhlciUyMGluJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000";
    const COLD_URL = "https://images.unsplash.com/photo-1551122560-c4bed8cdcc15?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvbGR3ZWF0aGVyJTIwaW4lMjBjaXR5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1000";
    const RAIN_URL = "https://images.unsplash.com/photo-1755347654491-5c8c16938fc9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbndlYXRoZXIlMjBpbiUyMGNpdHl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1000";

    return (
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city} {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <WbSunnyIcon /> : <AcUnitIcon />}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature = {info.temp}&deg;C</p>
                            <p>humidity = {info.humidity}</p>
                            <p>Min Temp = {info.tempMin}&deg;C</p>
                            <p>Max Temp = {info.tempMax}&deg;C</p>
                            <p>The weather can be described as <i>{info.weather}</i> and feels like = {info.feelsLike}&deg;C</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}