import {useState} from "react"; 
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";


const Navbar = () => {
    const [nav, setNav] = useState(false)

    const handleNav = () => {
        setNav(!nav)
    }

    return (
        <div className="flex justify-between items-center mx-auto px-4 max-w-[1240px] h-24 text-white">
            <h1 className="w-full font-bold text-[#00df9a] text-3xl">REACT.</h1>
            <ul className="hidden md:flex">
                <li className="p-4" >Home</li>
                <li className="p-4" >Company</li>
                <li className="p-4" >Resources</li>
                <li className="p-4" >About</li>
                <li className="p-4" >Contact</li>
            </ul>
            <div onClick={handleNav} className="md:hidden block">
                {nav ? <AiOutlineClose size={20}/>: <AiOutlineMenu size={20}/>}
            </div>

            <div className={nav ? "md:hidden top-0 left-0 fixed bg-[#000300] border-r border-r-gray-900 w-[60%] h-full ease-in-out duration-500" : "fixed left-[-100%]"}>
                <h1 className="ms-2 mt-8 w-full font-bold text-[#00df9a] text-3xl">REACT.</h1>
                <ul className="pt-24 uppercase">
                    <li className="p-4 border-b border-b-gray-600" >Home</li>
                    <li className="p-4 border-b border-b-gray-600" >Company</li>
                    <li className="p-4 border-b border-b-gray-600" >Resources</li>
                    <li className="p-4 border-b border-b-gray-600" >About</li>
                    <li className="p-4" >Contact</li>
                </ul>
            </div>

        </div>
    )
}

export default Navbar;