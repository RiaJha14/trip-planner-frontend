import React from 'react'

const Hero = () => {
  return (
    <section className='relative'>

      <div className='w-full overflow-hidden flex items-center '>
        <img className='w-full h-[89dvh] ' src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="TravelImg" />
      </div>

      <div className='absolute top-0 w-full h-[89dvh] bg-black opacity-55'>

      </div>


      <div>
        <div className='absolute top-0 flex text-center justify-center items-center flex-col mt-30 pt-30 text-white '>
          <h1 className=' text-5xl font-bold  '>Plan your trip with Clove Trip</h1>
          <p className='text- w-1/2 mx-auto  mt-10 text-lg'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, aspernatur quas illo ullam iste aut quod recusandae, facere voluptas distinctio rerum dicta deleniti consectetur totam corrupti sequi animi error eveniet?
          </p>
          <button className='border px-10 py-1 bg-purple-500 text-white text-lg font-semibold rounded hover:bg-purple-700 hover:cursor-pointer mt-10'>Get Started</button>


        </div>
      </div>


    </section>
  )
}

export default Hero