import React from 'react'

export default function Contact() {
  return (
    <>

      <div className='bg-white'>
        <div className='w-full h-full container mx-auto'>
          <img src="image-11.jpg" alt="bg-car" className='w-full' />
        </div>
      </div>

      <section className="w-full bg-white py-12 px-4 md:px-8 lg:px-16">
        {/* Heading */}
        <div className="container mx-auto mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-red-600 mb-2">
            Contact Us
          </h2>
          <p className="text-gray-800 font-medium">
            Call Us on <span className="font-semibold">+3221212 31213</span>
            <br />
            Mon - Fri 9 AM to 9 PM
          </p>
          <p className="mt-4 font-semibold">OR</p>
        </div>

        {/* Contact Form */}
        <form className="container mx-auto space-y-6">
          {/* Name & Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Contact No <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter contact number"
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-red-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-red-700 transition duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
