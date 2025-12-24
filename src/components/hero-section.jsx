import Profile from './../assets/profile.png';
import Background from './../assets/background.jpg';
const HeroSection = () => {
    return <>
        <div className="w-full bg-zinc-100 min-h-170 relative flex flex-row">
            <div className="w-full h-full absolute z-0 hero"></div>
            <div className="w-322 mx-auto grid grid-cols-10 relative px-4" >
                <div className="col-span-5 flex items-center">
                    <div className="flex flex-col">
                        <h2 className='text-[14pt] font-bold text-transparent bg-linear-to-b from-blue-500 to-purple-700 bg-clip-text'>Hi, I’m </h2>
                        <h2 className='text-[40pt] font-bold text-blue-950 mb-2' style={{lineHeight: "1"}}>Fadli Hermawan</h2>
                        <h2 className='text-[18pt] font-semibold mb-4 text-blue-950' style={{lineHeight : "1.2"}}>Fullstack Website Developer</h2>
                        <h3 className='text-[13pt] font-medium text-gray-500 mb-3' style={{lineHeight : "1.6"}}>I build fast, responsive, and secure websites using modern technologies and best practices.</h3>
                        <h3 className='flex flex-wrapper font-semibold text-[16px] mb-6 text-blue-950' style={{letterSpacing: "0.5px"}}>Frontend • Backend • REST API • Performance</h3>
                        <div className='flex flex-wrapper gap-4'>
                            <button className='text-[16px] font-semibold px-5 rounded-full bg-linear-to-b from-blue-500 to-purple-700 text-white'>View My Portfolio</button>
                            <button className='text-[16px] font-semibold p-0.75 rounded-full bg-linear-to-b from-blue-500 to-purple-700'>
                                <div className="bg-white rounded-full py-1.75 px-5">
                                    <span className='text-transparent bg-linear-to-b from-blue-500 to-purple-700 bg-clip-text'>Contact Me</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-4 flex items-center justify-center">
                    <img src={Profile} alt="" className='sm:w-100' />
                </div>
            </div>
        </div>
    </>
}

export default HeroSection