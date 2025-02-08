import React from 'react';
import Image from 'next/image';
import smiu from "../Assests/Gcuh.png"
import formen from "../Assests/Gcuh.png"
import uni from "../Assests/smartkidschool.png"
import gover from "../Assests/GovernorLogo.png"
const Page = () => {
    return (
        <div className=' w-auto h-auto  md:h-screen bg-black items-center pb-5' >
             <div className="h-auto w-full flex flex-wrap flex-col
            items-center"> 
            <p className="text-white font-bold text-3xl
            md:text-4xl text-center mt-20">My <span className='text-cyan-300'>Education</span></p>
            <div className="w-36 h-1 border-b-4 border-yellow-400 
            mt-2 rounded-2xl md:mt-4 mb-12">
        </div>
        
        
             
        <div className='md:flex items-center gap-10 flex-wrap  justify-center'>
            <div className='flex items-center w-[350px]  lg:w-[500px]  gap-5 bg-slate-600 text-white rounded-lg shadow-2xl  '>
                <div><Image className='h-40 w-36  rounded-lg bg-white' src={smiu} alt="" /></div>
                <div>
                    <h3 className='text-xl pt-2 font-semibold'>Bachelor of Science in Computer Science</h3>
                    <p className='pt-2 '>Government College University Hyderabad</p>
                    <p className='pt-2'>2024..... | present </p>
                </div>
            </div>
            <div className='flex items-center w-[350px] lg:w-[500px] gap-5 bg-slate-600 text-white rounded-lg shadow-2xl mt-2 '>
                <div><Image className='h-40 w-36 rounded-lg bg-white' src={gover} alt="" /></div>
                <div>
                    <h3 className='text-xl pt-2 font-semibold'>Artificial Intelligence & Web 3.O</h3>
                    <p className='pt-2 '>Sindh Governor House</p>
                    <p className='pt-2'>2024- | Present </p>
                </div>
            </div>
            <div className='flex items-center w-[350px] lg:w-[500px] gap-5 bg-slate-600 text-white rounded-lg shadow-2xl  mt-2'>
                <div><Image className='h-40 w-36  rounded-lg bg-white' src={formen} alt="" /></div>
                <div>
                    <h3 className='text-xl pt-2 font-semibold'>HSC \ Pre -Engineering </h3>
                    <p className='pt-2 '>Government College Hyderabad</p>
                    <p className='pt-2 '>Grade : A </p>
                    <p className='pt-2'>2021-2023</p>
                </div>
            </div>
            <div className='flex items-center w-[350px] lg:w-[500px] gap-5 bg-slate-600 text-white rounded-lg shadow-2xl mt-2 '>
                <div><Image className='h-40 w-36  rounded-lg bg-white' src={uni} alt="" /></div>
                <div>
                    <h3 className='text-xl pt-2 font-semibold'>SSC \ Computer Science </h3>
                    <p className='pt-2 '>Smart Kids High School Hyderabad</p>
                    <p className='pt-2 '>Grade : A </p>
                    <p className='pt-2'>2019-2021</p>
                </div>
            </div>
            
        </div>
    </div>
    </div>
            
            
    
    );
}

export default Page;
