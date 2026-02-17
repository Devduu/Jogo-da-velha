import { useState } from "react"
import Quadrado from './Quadrado'


// FUNÇÃO CALCULAR VENCEDOR 

function calcularVencedor(quadrados){

  const linhas=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];
  //LÓGICA DO JOGO  
  for(let i=0; i<linhas.length;i++){
    const [a,b,c] = linhas[i];
    //verifica se as 3 casas (a,b,c) estão ocupadas e se estão ocupadas pelo mesmo simbolo, 
    // se sim retorna o vencedor
    if(quadrados[a] && quadrados[a] === quadrados[b] && quadrados[a] === quadrados[c]){
      return quadrados[a];
    }
  }
  return null

}

const Tela = () => {
//cria um array com 9 posições vazias e preenche cada uma dela com o valor nulo
  const [quadrados,setQuadrados]= useState(Array(9).fill(null))
  const [proximo,setProximo] =useState(true);

  //Função handleClick

  const handleClick=(i)=>{
    if(quadrados[i] || calcularVencedor(quadrados)){
      return;
    }
    const proximoQuadrado = quadrados.slice();
      if(proximo){
        proximoQuadrado[i] ="X";
      }else{
        proximoQuadrado[i] ="O";
      }

      setQuadrados(proximoQuadrado);
      setProximo(!proximo);
  }

  const vencedor = calcularVencedor(quadrados)
  let status;

  if(vencedor){
    status="Você Ganhou " +  vencedor;
  }else if(quadrados.every(Boolean)){ //metodo que verifica se todos do array for verdadeiro
    status="Deu Velha"
  }else{
    status="Próximo a jogar: " + (proximo ? " X" : " O");
  }

  return (
    <div className="bg-gray-800 text-green-400 uppercase p-6 rounded-2xl shadow-2xl flex flex-col items-center">
      <h1 className="text-white text-3xl">Jogo da Velha</h1>
      <div className="text-xl sm:text-2xl font-bold mb-4">{status}</div>
      <div className="grid grid-cols-3 gap-2">
        {quadrados.map((valor,i)=>(
          <Quadrado key={i} valor={valor} onCliqueQuadrado={()=>handleClick(i)}/>
        ))}
      </div>
      <button onClick={()=>{
        setQuadrados(Array(9).fill(null));
        setProximo(true)
      }} className="mt-6 mb-6 px-4 py-3 bg-green-600 text-white rounded-2xl hover:bg-green-800">Jogar Novamente
      </button>
      <h6 className="text-[10px] mt-4">&copy; todos os direitos reservados</h6>
    </div>
  )
}

export default Tela