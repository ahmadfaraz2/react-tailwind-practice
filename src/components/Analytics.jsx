import Laptop from "../assets/laptop.jpg"

const Analytics = () => {
    return (
        <>
            <div className="bg-white px-4 py-16 w-full">
                <div className="gap-4 grid md:grid-cols-2 mx-auto max-w-[1240px]">
                    <img className="mx-auto my-4 rounded w-[500px]" src={Laptop} alt="laptop image" />
                    <div className="flex flex-col justify-center">
                        <p className="font-bold text-[#00df9a] uppercase">Data Analytics Dashboard</p>
                        <h1 className="py-2 font-bold text-2xl sm:text-3xl md:text-4xl">Manage Data Analytics Centrally</h1>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia odit, quam quibusdam at ab omnis, ipsa doloribus eveniet repellat unde, atque similique modi est.</p>
                        <button className="bg-black mx-auto md:mx-0 my-6 py-3 rounded-md w-[200px] font-medium text-[#00df9a]">Get Started</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Analytics;