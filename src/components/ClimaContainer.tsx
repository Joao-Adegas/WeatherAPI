import { useState,useEffect } from "react";
import axios from "axios";
import "../components/ClimaContainer.sass";
import { z } from "zod";

const schema = z.object({
  cidade:z.string().min(2,"O nome da Cidade deve ter pelo menos dois caracteres").regex(/^[A-Za-z]+$/,{
    message:"Digite apenas letras, sem numeros ou simbolos"
  })
});

interface ForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    condition: {
      text: string;
      icon: string;
    };
  };
}

interface Forecast {
  forecast: {
    forecastday: ForecastDay[];
  };
}

interface WeaterResponse {
    location : {
        name: string;
        country: string;
        region:string;
        localtime:string;
    };
    current: {
        temp_c:number;
        humidity:number;
        feelslike_c:number;
        last_updated:string;
        vis_km:number;
        condition:{
            text:string;
            icon:string;
            code:number;
        };
    };
}

export default function Clima(){
    
    const [data,setData] = useState(false);
    const [search,setSearch] = useState(false)
    const [inputCidade, setInputCidade] = useState('');
    const [cidade, setCidade] = useState('');
    const [temperatura,setTemperatura]= useState < number | null >(null);
    const [nomeCidade, setNomeCidade] = useState("")
    const [regiao,setRegiao] = useState<string | null>(null);
    const [umidade,setUmidade] = useState <number | null>(null);
    const [sensasacoTermica,setSensacaoTermica] = useState< number | null >(null);
    const [ultimaAtualizacao,setUltimaAtualizacao] = useState<string | null>(null);
    const [dataEHoraAtual,setDataEHoraAtual]= useState<string | null>(null);
    const [descricao,setDescricao] = useState<string | null>(null);
    const [velocidadeVento,setVelocidadeVento] = useState<number | null>(null);
    const [icon,setIcon] = useState<string | null>(null);
    const [erro,setErro] = useState('');
    const [errorImage,setErrorImage] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [dataPrevisao, setDataPrevisao] = useState<ForecastDay[]>([]);
    const [maximaTemperatura,setMaximaTemperatura] = useState <number | null>(null); 
    const [minimoTemperatura,setMinimaTemperatura] = useState<number | null>(null);
    const [condition,setCondition] = useState<{text:string;icon:string} | null>(null);
    
    useEffect(() => {
        const timer = setTimeout(() => {
        setExpanded(true);
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    async function buscarClima() {
        if(!cidade) return;

        try{
            

            const apiKey = '5a378b5241964a95b67161819252907'
            const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cidade}&lang=pt-br`
            const urlForecast = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${cidade}&days=7&lang=pt`

            const response = await axios.get<WeaterResponse>(url);

            if(response.status == 404){
                setErrorImage(true)
            }

            const responseForecast = await axios.get<Forecast>(urlForecast);
            setTemperatura(response.data.current.temp_c);
            setCidade(response.data.location.name);
            setUmidade(response.data.current.humidity)
            setTemperatura(response.data.current.temp_c)
            setSensacaoTermica(response.data.current.feelslike_c)
            setNomeCidade(response.data.location.name);
            setDescricao(response.data.current.condition.text);
            setVelocidadeVento(response.data.current.vis_km)
            setRegiao(response.data.location.region)     
            setIcon(response.data.current.condition.icon); 
            setDataPrevisao(responseForecast.data.forecast.forecastday)

            const weatherConditions:Record<number, { text: string; icon: string }> = {
                1000: { text: 'Céu limpo', icon: 'https://cdn-icons-png.flaticon.com/512/869/869869.png' },
                1003: { text: 'Parcialmente nublado', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163624.png' },
                1006: { text: 'Nublado', icon: 'https://cdn-icons-png.flaticon.com/512/414/414825.png' },
                1009: { text: 'Muito nublado', icon: 'https://cdn-icons-png.flaticon.com/512/414/414927.png' },
                1030: { text: 'Nebuloso', icon: 'https://cdn-icons-png.flaticon.com/512/4005/4005902.png' },
                1063: { text: 'Chuva leve', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163627.png' },
                1066: { text: 'Neve leve', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1069: { text: 'Chuva congelada leve', icon: 'https://cdn-icons-png.flaticon.com/512/414/414974.png' },
                1072: { text: 'Neve congelada leve', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1087: { text: 'Trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1114: { text: 'Neve congelada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1117: { text: 'Neve pesada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1135: { text: 'Neblina', icon: 'https://cdn-icons-png.flaticon.com/512/4005/4005902.png' },
                1147: { text: 'Neblina forte', icon: 'https://cdn-icons-png.flaticon.com/512/4005/4005902.png' },
                1150: { text: 'Chuva leve intermitente', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163627.png' },
                1153: { text: 'Chuva leve', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163627.png' },
                1168: { text: 'Chuva leve com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163627.png' },
                1171: { text: 'Chuva leve com neve', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1180: { text: 'Chuva leve com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1183: { text: 'Chuva moderada', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163630.png' },
                1186: { text: 'Chuva moderada com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163630.png' },
                1189: { text: 'Chuva moderada com neve', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1192: { text: 'Chuva moderada com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1195: { text: 'Chuva forte', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163634.png' },
                1198: { text: 'Chuva forte com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/1163/1163634.png' },
                1201: { text: 'Chuva forte com neve', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1204: { text: 'Chuva forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1207: { text: 'Neve leve com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1210: { text: 'Neve leve com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1213: { text: 'Neve moderada com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1216: { text: 'Neve moderada com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1219: { text: 'Neve forte com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1222: { text: 'Neve forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1225: { text: 'Neve muito forte com neblina', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1237: { text: 'Neve muito forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1240: { text: 'Chuva leve com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1243: { text: 'Chuva moderada com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1246: { text: 'Chuva forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1249: { text: 'Neve leve com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1252: { text: 'Neve moderada com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1255: { text: 'Neve forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1258: { text: 'Neve muito forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/642/642102.png' },
                1261: { text: 'Chuva congelada leve com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/414/414974.png' },
                1264: { text: 'Chuva congelada moderada com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/414/414974.png' },
                1267: { text: 'Chuva congelada forte com trovoada', icon: 'https://cdn-icons-png.flaticon.com/512/414/414974.png' },
                1273: { text: 'Trovoada com chuva', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1276: { text: 'Trovoada com neve', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1279: { text: 'Trovoada com chuva congelada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
                1282: { text: 'Trovoada com neve congelada', icon: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png' },
            };

            const code = response.data.current.condition.code;

    
            if (code in weatherConditions) {
                setCondition(weatherConditions[code]);
            } else {
                setCondition(null);
            }
            
            const ultimaAtualizacao = new Date (response.data.current.last_updated)
            const dataHoraAtual = new Date(response.data.location.localtime);
    
            console.log(responseForecast.data.forecast.forecastday)
            console.log(responseForecast.data.forecast.forecastday)
            
            setDataEHoraAtual(dataHoraAtual.toISOString())
            setUltimaAtualizacao(ultimaAtualizacao.toISOString());
            setErro('')
            setData(true)
            setErrorImage(false)
        }
        catch{
            setErro("Erro ao buscar na API");
            setTemperatura(null);
            setUmidade(null);
            setTemperatura(null);
            setSensacaoTermica(null);
            setNomeCidade("");
            setDescricao(null);
            setVelocidadeVento(null)
            setRegiao(null)
            setIcon(null)
            setData(false)
            setErrorImage(true)
        }
    }

    const handleKeyDown = (event:React.KeyboardEvent<HTMLInputElement>) =>{
        if(event.key === 'Enter'){
            buscarClima();
            setSearch(true)
        }
    }

    {dataPrevisao.map((day,index)=>{
        const dateObj = new Date(day.date)
    })}

    return(
      
        //         {ultimaAtualizacao != null && (<p>{ultimaAtualizacao.slice(0,10)} as {ultimaAtualizacao.slice(11,16)}</p>)}
        //         {sensasacoTermica != null && (<p>Sensação Térmica: {sensasacoTermica}</p>)}
        //         {dataEHoraAtual != null && (<p>{dataEHoraAtual.slice(0,10)} as {dataEHoraAtual.slice(11,16)}</p>)}
        //         {descricao != null && (<p>{descricao}</p>)}
        //         {regiao != null && (<p>{regiao}</p>)}J

        
        <div className="flex1">

            <div className={`container ${(data  || erro) ? "expanded" : ""}`}>
            

                    <div className="search-box">
                        <i className="bi bi-geo-alt-fill"></i>
                        <input type="text" placeholder="Escreva uma Cidade" className="input" value={cidade} onChange={(e) => setCidade(e.target.value)} onKeyDown={handleKeyDown}/>
                        <button className="fa-solid fa-magnifyng-glass" >
                            <i className="bi bi-search"></i>
                        </button>
                    </div>

                    <div className="nameCity">
                        {data != false && <p>Clima em {nomeCidade}</p>}
                    </div>

                    <div className="image-icon">
                    {(data != false && condition != null) ? (
                            <img className="img-icone" src={condition.icon} alt={condition.text} />
                        ) : (
                            <></>
                        )}
                    </div>

                    <div className="not-found">
                        {(errorImage == true) && <img src="../src/assets/404-error.svg" alt="image-error-404" className="img-404"/>}
                        {erro && <h3>Ocorreu um erro</h3>}
                    {erro && <p className="errorMessage">{erro}</p>}
                    </div>


                    <div className="weather-box">
                        <img src="" alt="" />
                        <p className="temperature">{temperatura != null && (<p>{Math.floor(temperatura)} °C </p>)}</p>
                        <p className="descricao">{descricao != null && (<p>{descricao}</p>)}</p>
                    </div>

                    <div className="weather-details">
                        <div className="humidity">
                            {umidade != null && (<i className="bi bi-droplet-fill"></i>)}
                            <div className="text">
                                <span className="data">{umidade != null && (<p>{umidade} %</p>)}</span>
                                {umidade != null && (<p className="title">Humidity</p>)}
                            </div>
                        </div>

                        <div className="wind">
                            {velocidadeVento != null && (<i className="bi bi-wind"></i>)}
                            <div className="text">
                                <span className="data">{velocidadeVento != null && (<p>{velocidadeVento}  Km/h</p>)}</span>
                                {velocidadeVento != null && (<p className="title">Wind Speed</p>)}
                            </div>
                        </div>
                    </div>
            
                
            </div>

            <div className={`container-days-week ${(erro) ? "errorContainer":""}`}>
        
                   {/* {descricao != null && (<p>{descricao}</p>)}
                    {(data != false && condition != null) ? (
                            <img className="img-sevem-days" src={condition.icon} alt={condition.text} />
                        ) : (
                            <></>
                    )} */}
                   {dataPrevisao.map((day, index) => (
                        <div key={index} className={`day ${(erro) ? "errorContainer":""} `}>
                        <p className={`weekday ${(erro) ? "errorContainer":""} `}> {new Date(day.date)
                            .toLocaleDateString("pt-BR", { weekday: "long" })
                            .replace("-feira", "")
                            .replace(/^./, (str) => str.toUpperCase()
                        )}
                        </p>
                        {/* <p className="date">{day.date.slice(5,11)}</p> */}
                        <img src={day.day.condition.icon} alt={day.day.condition.text} className={`img-sevem-days ${(erro) ? "errorContainer":""}`} />
                        {/* <p className="temp">Máx: {Math.round(day.day.maxtemp_c)}°C - {Math.round(day.day.mintemp_c)}°C</p> */}
                        </div>
                    ))} 
              
                
            </div>
        </div>
        
 

    )
}