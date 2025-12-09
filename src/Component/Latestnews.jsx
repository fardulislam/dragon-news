import React from 'react';
import Marquee from 'react-fast-marquee';

const Latestnews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3' >
           <p className='text-base-100 bg-secondary px-3 py-2'>latest</p>
           <Marquee className='flex gap-5' pauseOnHover={true} speed={40}>
            <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, maiores?</p>
            
            <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, maiores?</p>

            <p className='font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, maiores?</p>
           </Marquee>
           
        </div>
    );
};

export default Latestnews;