                      // destruct 
const Quadrado = ({valor,onCliqueQuadrado}) => {
  return (
    <button onClick={onCliqueQuadrado} className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white border-gray-400 text-3xl font-bold flex items-center justify-center transition-colors duration-300 text-black hover:bg-green-40">
        {valor}
    </button>
  )
}

export default Quadrado