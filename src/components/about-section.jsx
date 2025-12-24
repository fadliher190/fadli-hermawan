import Profile from './../assets/profile.png';
import Background from './../assets/background.svg';
const AboutSection = () => {
    return <>
        <div className="w-full bg-zinc-100 min-h-170 relative">
            <div className="w-322 mx-auto grid grid-cols-10 relative" >
                <div className="col-span-1"></div>
                <div className="col-span-4 flex items-start justify-start">
                    <img src={Profile} alt="" className='sm:w-100' />
                </div>
                <div className="col-span-4 flex items-start justify-end">
                    <div className="flex flex-col">
                        <h2 className='text-[40px] font-bold'>My <span className='text-transparent bg-linear-to-b from-blue-500 to-purple-700 bg-clip-text'>About</span></h2>
                        <p>I’m a web developer with a strong focus on building clean, scalable, and maintainable applications.I enjoy solving real-world problems through thoughtful engineering and modern web technologies.</p>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default AboutSection