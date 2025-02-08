import React from 'react';

const Page = () => {
    return (
        
              <div className=' w-auto  h-auto  md:w-ful md:h-screen bg-black items-center pb-12' >
                 <div className="h-auto w-full flex flex-wrap flex-col items-center"> 
                    <p className="text-white font-bold text-3xl md:text-4xl text-center mt-28">Contact Me</p>
                 <div className="w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-1"></div>
                 {/* contact form  */}
           <div className='w-96 items-center'>      
            <form className='pl-5 text-gray-600'>
                <div className='pb-8 text-xl'>Name<input className='p-2 w-80 md:w-96 border-yellow-400 border-4 rounded-xl text-lg' type="text" name="" id="" placeholder='Enter your full name' required /></div>
                <div className='pb-8 text-xl'>E-mail<input className='p-2 w-80 md:w-96 border-yellow-400 border-4 rounded-xl text-lg' type="email" name="" id="" placeholder='Enter your email' required /></div>
                <div className='pb-8 text-xl'>Phone<input className='p-2 w-80 md:w-96 border-yellow-400 border-4 rounded-xl text-lg ' type="contact" name="" id="" placeholder='contact number' required /></div>
                <div className='pb-2 text-xl'>Description<input className='p-2 w-80 md:w-96 h-32 pb-24 border-yellow-400 border-4 rounded-xl text-lg ' type='text' name="" id="" placeholder='Messege....' required /></div>
                <div className='pl-64'>
            <button 
            className='w-28 h-10 mb-4 bg-green-500 text-white font-semibold text-xl rounded-lg hover:bg-green-800 duration-300'>
                Submit
                </button>
            </div>
            </form>
            
            </div>
           
        </div>




      </div>
 
    );
}

export default Page;
