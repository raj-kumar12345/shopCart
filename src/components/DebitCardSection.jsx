import debitcard from '../assets/debitcard.png'

const DebitCardSection = () => {

  return (
    <div className='h-[334px] w-full bg-[#ffe6cc] relative flex'>
        <div>
            <h1 className='absolute top-1/4 left-1/5 text-5xl font-bold text-[#333333] '>Get 5% Cash back</h1>
            <p className='absolute top-[43%] left-1/5 text-2xl font-semibold text-[#333333] '>on Shopcart.com</p>
            <button
            onClick={()=> navigate('/home/card')}
            className='absolute top-[60%] left-1/5 text-xl text-white px-5 py-3 rounded-4xl bg-[#003d29] cursor-pointer font-semibold' >Learn more</button>
        </div>
        <div className=' h-[290px]  w-[420px] absolute top-1/9 right-1/6'>
            <img className='h-full w-full ' src={debitcard} alt="" />
        </div>
    </div>
  )
}

export default DebitCardSection