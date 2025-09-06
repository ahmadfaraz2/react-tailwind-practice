

const Newsletter = () => {
    return (
        <>
            <div className="px-4 py-16 w-full text-white">
                <div className="grid md:grid-cols-3 mx-auto max-w-[1240px]">
                    <div className="md:col-span-2 my-4">
                        <h1 className="py-2 font-bold text-2xl sm:text-3xl md:text-4xl">Want tips & tricks to optimize your flow?</h1>
                        <p>Sign up to our Newsletter and stay up to date.</p>
                    </div>
                    <div className="">
                        <div className="flex sm:flex-row flex-col justify-between items-center w-full">
                            <input className="flex bg-white p-3 rounded-md w-full text-black" type="email" placeholder="Enter Email" />
                            <button className="bg-[#00df9a] my-6 ml-4 py-3 rounded-md w-[200px] font-medium text-black">Notify Me</button>
                        </div>
                        <p>We care about the protection of your data. Read our <span className="text-[#00df9a]">Privacy Policy.</span></p>
                    </div>

                </div>
            </div>
        </>
    )
}


export default Newsletter;