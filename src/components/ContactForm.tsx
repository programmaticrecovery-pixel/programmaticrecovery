
'use client'

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    message: '',
    way: 'phone',
  });

  const [loading, setLoading] = useState<boolean>(false)

  // Simple validation logic
  const isFilled = (value: string) => value.trim().length > 0;
  const isEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/post-contact', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if(!res.ok) {
        throw new Error('Failed to submit form. Please try again.')
      }

      const data = await res.json()
      toast.success(data.message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      })
      console.log(data)
    } catch (err) {
      if(err instanceof Error) {
        console.error(err.message)
        toast.error(err.message, {
          autoClose: 5000
        })
      }
    }finally{
      setLoading(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        message: '',
        way: 'phone',
      })
    }
  }

  const showCheck = (fieldName: keyof typeof formData) => {
    const val = formData[fieldName];
    if (fieldName === 'email') return isEmail(val);
    return isFilled(val);
  };

  return (
    <section className="w-full py-16 bg-white flex justify-center">
      <ToastContainer/>
      <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        
        <form className="space-y-12" onSubmit={handleSubmit}>
          
          {/* Top Grid: Personal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            
            {/* First Name */}
            <div className="relative">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name*"
                className="w-full border-b border-gray-200 py-3 px-1 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors bg-transparent peer"
              />
              {showCheck('firstName') && (
                <Check className="absolute right-0 top-3 text-green-500 w-5 h-5 animate-in fade-in zoom-in duration-300" />
              )}
            </div>

            {/* Last Name */}
            <div className="relative">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name*"
                className="w-full border-b border-gray-200 py-3 px-1 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors bg-transparent"
              />
              {showCheck('lastName') && (
                <Check className="absolute right-0 top-3 text-green-500 w-5 h-5 animate-in fade-in zoom-in duration-300" />
              )}
            </div>

            {/* Email Address */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address*"
                className="w-full border-b border-gray-200 py-3 px-1 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors bg-transparent"
              />
              {showCheck('email') && (
                <Check className="absolute right-0 top-3 text-green-500 w-5 h-5 animate-in fade-in zoom-in duration-300" />
              )}
            </div>

            {/* Phone Number */}
            <div className="relative">
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number*"
                className="w-full border-b border-gray-200 py-3 px-1 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors bg-transparent"
              />
              {showCheck('phoneNumber') && (
                <Check className="absolute right-0 top-3 text-green-500 w-5 h-5 animate-in fade-in zoom-in duration-300" />
              )}
            </div>

          </div>

          {/* Message Area */}
          <div className="relative mt-8">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your question!"
              rows={1} // Start small, user can expand if needed, but design shows line
              className="w-full border-b border-gray-200 py-3 px-1 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors bg-transparent resize-none"
            />
             {formData.message.length > 0 && (
                <Check className="absolute right-0 top-3 text-green-500 w-5 h-5 animate-in fade-in zoom-in duration-300" />
              )}
          </div>

          <div className="space-y-4">
            <label className="text-[#1e3a8a] font-medium text-lg">
              Way to Contact<span className="text-cyan-400">*</span>:
            </label>
            <div className="flex flex-wrap gap-8">
              {['PhoneNumber', 'Email', 'Other'].map((method) => (
                <label key={method} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="radio"
                      name="way"
                      value={method}
                      checked={formData.way === method}
                      onChange={handleChange}
                      className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#20c4a6] transition-colors"
                    />
                    <div className="absolute w-2.5 h-2.5 bg-[#20c4a6] rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200" />
                  </div>
                  <span className={`text-lg ${formData.way === method ? 'text-gray-700' : 'text-gray-400 group-hover:text-gray-600'} transition-colors`}>
                    {method}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="px-10 py-3 bg-gradient-to-r from-[#2c24b3] to-[#20c4a6] text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:opacity-95 transition-all duration-300 transform active:scale-95"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default ContactForm;