import Single from "../assets/single.png"
import Double from "../assets/double.png"
import Triple from "../assets/triple.png"

const Cards = () => {
    return (
        <>
            <div className='bg-white px-4 py-[10rem] w-full'>
                <div className='gap-8 grid md:grid-cols-3 mx-auto max-w-[1240px]'>
                    <div className='flex flex-col shadow-xl my-4 py-4 rounded-lg w-full hover:scale-105 duration-300'>
                        <img className="bg-white mx-auto mt-[-3rem] w-20" src={Single} alt="single-user" />
                        <h2 className='py-8 font-bold text-2xl text-center'>Single User</h2>
                        <p className='font-bold text-4xl text-center'>$149</p>
                        <div className='font-medium text-center'>
                            <p className='mx-8 mt-8 py-2 border-b'>500 GB Storage</p>
                            <p className='mx-8 py-2 border-b'>1 Granted User</p>
                            <p className='mx-8 py-2 border-b'>Send up to 2 GB</p>
                        </div>
                        <button className='bg-[#00df9a] mx-auto my-6 px-6 py-3 rounded-md w-[200px] font-medium text-black'>Start Trail</button>
                    </div>
                    <div className='flex flex-col bg-gray-100 shadow-xl my-4 py-4 rounded-lg w-full hover:scale-105 duration-300'>
                        <img className="bg-white mx-auto mt-[-3rem] w-20" src={Double} alt="patnership" />
                        <h2 className='py-8 font-bold text-2xl text-center'>Partnership</h2>
                        <p className='font-bold text-4xl text-center'>$199</p>
                        <div className='font-medium text-center'>
                            <p className='mx-8 mt-8 py-2 border-b'>500 GB Storage</p>
                            <p className='mx-8 py-2 border-b'>1 Granted User</p>
                            <p className='mx-8 py-2 border-b'>Send up to 2 GB</p>
                        </div>
                        <button className='bg-black mx-auto my-6 px-6 py-3 rounded-md w-[200px] font-medium text-[#00df9a]'>Start Trail</button>
                    </div>
                    <div className='flex flex-col shadow-xl my-4 py-4 rounded-lg w-full hover:scale-105 duration-300'>
                        <img className="bg-white mx-auto mt-[-3rem] w-20" src={Triple} alt="group-account" />
                        <h2 className='py-8 font-bold text-2xl text-center'>Group Account</h2>
                        <p className='font-bold text-4xl text-center'>$299</p>
                        <div className='font-medium text-center'>
                            <p className='mx-8 mt-8 py-2 border-b'>500 GB Storage</p>
                            <p className='mx-8 py-2 border-b'>1 Granted User</p>
                            <p className='mx-8 py-2 border-b'>Send up to 2 GB</p>
                        </div>
                        <button className='bg-[#00df9a] mx-auto my-6 px-6 py-3 rounded-md w-[200px] font-medium text-black'>Start Trail</button>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Cards;