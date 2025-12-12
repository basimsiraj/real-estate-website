import React from 'react';
import { toast } from 'react-toastify';

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "8cb5419d-8621-45d7-b471-4911f4bc6218");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message);
      setResult("");
    }
  };

  return (
    <section className='flex flex-col justify-center items-center pb-14 px-6 lg:px-32' id='contact'>
      <h2 className='md:text-[30px] font-bold mb-3 text-center text-[28px]'>Contact With Us</h2>
      <p className='text-gray-500 mb-14 text-center'>Ready to make a move? Let's build your future together</p>
      <div className='w-full max-w-[672px] text-gray-600'>
        <form onSubmit={onSubmit}>
          <div className='flex-none md:flex md:gap-6 md:justify-between'>
            <div className='w-full'>
              <label className='font-medium'>Name</label>
              <input type="text" name='Name' placeholder='Enter your name' required className='w-full border border-gray-300 px-4 py-2 rounded outline-none block mt-2' />
            </div>
            <div className='mt-2 md:mt-0 w-full'>
              <label className='font-medium'>Email</label>
              <input type="email" name='Email' placeholder='Enter your email' required className='w-full border border-gray-300 px-4 py-2 rounded outline-none block mt-2' />
            </div>
          </div>
          <div className='mt-2'>
            <label className='font-medium'>Message</label>
            <textarea rows="10" name='Message' placeholder='Enter your message' required className='w-full border border-gray-300 px-4 py-2 rounded outline-none block mt-2'></textarea>
          </div>
          <div className='text-center'>
            <button className='mt-5 bg-blue-600 text-white px-12 py-2 rounded'>
              {result ? result : "Send Message"}</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact;
