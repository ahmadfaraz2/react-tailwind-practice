import {
    FaDribbbleSquare,
    FaFacebookSquare,
    FaGithubSquare,
    FaInstagram,
    FaTwitterSquare
} from 'react-icons/fa'

const Footer = () => {
    return (
        <>
            <div className='grid md:grid-cols-3 mx-auto px-4 py-18 max-w-[1240px] text-gray-300'>
                <div>
                    <h1 className="w-full font-bold text-[#00df9a] text-3xl">REACT.</h1>
                    <p className='py-4'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi quisquam quos praesentium similique, excepturi eos quaerat optio temporibus nobis in! Aliquid quia minima minus.</p>
                    <div className='flex justify-between my-6 w-[75%]'>
                        <FaFacebookSquare size={30} />
                        <FaInstagram size={30} />
                        <FaGithubSquare size={30} />
                        <FaTwitterSquare  size={30}/>
                        <FaDribbbleSquare size={30} />
                    </div>
                </div>
                <div className='flex justify-between lg:col-span-2 mt-6'>
                    <div>
                        <h3 className='font-medium text-gray-400'>Solutions</h3>
                        <ul>
                            <li className='py-2 text-sm'>Analytics</li>
                            <li className='py-2 text-sm'>Marketing</li>
                            <li className='py-2 text-sm'>Commerce</li>
                            <li className='py-2 text-sm'>Insights</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='font-medium text-gray-400'>Support</h3>
                        <ul>
                            <li className='py-2 text-sm'>Pricing</li>
                            <li className='py-2 text-sm'>Documentation</li>
                            <li className='py-2 text-sm'>Guides</li>
                            <li className='py-2 text-sm'>API Status</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='font-medium text-gray-400'>Company</h3>
                        <ul>
                            <li className='py-2 text-sm'>About</li>
                            <li className='py-2 text-sm'>Blog</li>
                            <li className='py-2 text-sm'>Jobs</li>
                            <li className='py-2 text-sm'>Press</li>
                            <li className='py-2 text-sm'>Careers</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='font-medium text-gray-400'>Legal</h3>
                        <ul>
                            <li className='py-2 text-sm'>Claim</li>
                            <li className='py-2 text-sm'>Policy</li>
                            <li className='py-2 text-sm'>Terms</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Footer;