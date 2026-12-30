import React from 'react'
import { Headset, MapPinned, Users, Wallet } from 'lucide-react'
const featuresList = [
  {
    heading: "24 * 7 Customer Support",
    content: "We provide complete customer support for better experience and solving your issues.",
    icon: Headset
  },

  {

    heading: "Smart Budget Planning",
    content: "Calculate your estimated trip expenses and manage your travel budget without overspending.",
    icon: Wallet
  },

  {
    heading: "Collaborate with Friends",
    content: "Invite your friends to plan trips together, share ideas, and make travel decisions as a team.",
    icon: Users
  },

  {
    heading: "Personalized Trip Planning",
    content: "Create customized travel plans by selecting your destinations, travel dates, and preferences.",
    icon: MapPinned
  }

]
const Features = () => {
  return (
    <section className='py-20 px-20 bg-amber-50'>

      <div>
        <h2 className='text-center text-4xl font-bold mb-24'>Features</h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 text-center '>


        {
          featuresList.map((data, index) => {

            return (
              <div key={index} className='border rounded-lg p-4 border-gray-400 bg-white  '>

                <data.icon className='mx-auto h-15 w-15 mt-4 text-purple-700' />

                <h3 className='text-2xl font-semibold mt-4'>{data.heading}</h3>
                <p className='text-gray-700 my-2'>{data.content}</p>



              </div>

            )
          })


        }
      </div>

    </section>
  )
}

export default Features