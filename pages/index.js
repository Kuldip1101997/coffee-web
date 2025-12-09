import { useEffect, useState } from 'react';
import { BsClock } from 'react-icons/bs'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from "@emailjs/browser";


// import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader  
// import { Carousel } from 'react-responsive-carousel';

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import OurMenus from '@/components/OurMenus';





export default function Home() {
  const [windowSize, setWindowSize] = useState(getWindowSize());
  const [ourMenus, setOurMenus] = useState(false);
  const [selectedMenus, setSelectedMenus] = useState('');
  const [selectMenu, setSelectMenu] = useState('');
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  useEffect(() => {
    function handleWindowResize() {
      setWindowSize(getWindowSize());
      console.log(windowSize)
    }

    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  const gotoTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  function getWindowSize() {
    if (typeof window !== "undefined") {
      const { innerWidth, innerHeight } = window;
      console.log(window)
      return { innerWidth, innerHeight };
    }

  }
  console.log(windowSize)

  const allCard = [
    {
      img: '/cardImg-1.png',
      name: 'Cozy Ambiance',
      desc: 'Immerse yourself in a warm, inviting atmosphere perfect for work and relaxation.',
      // btnName: 'See more',
    },
    {
      img: '/cardImg-2.png',
      name: 'Exquisite Brews',
      desc: 'Indulge in a diverse selection of premium coffee blends sourced from around the world',
      // btnName: 'See more',
    },
    {
      img: '/cardImg-3.png',
      name: 'Gourmet Delights',
      desc: 'Elevate your experience with delectable pastries, desserts, and snacks',
      // btnName: 'See more',
    },
    {
      img: '/cardImg-4.png',
      name: 'Convenient Location',
      desc: 'Centrally located for your convenience, we provide a tranquil oasis amidst',
      // btnName: 'See more',
    },
    {
      img: '/cardImg-5.png',
      name: 'Regular Events',
      desc: 'Enjoy themed nights, live music, and coffee tasting events.',
      // btnName: 'See more',
    },
    {
      img: '/cardImg-6.png',
      name: 'Friendly Baristas',
      desc: ' Our skilled baristas are passionate about coffee. They craft each cup with care',
      // btnName: 'See more',
    }
  ]

  const dates = [
    {
      url: '/Rectangle-1.png'
    },
    {
      url: '/Rectangle-2.png'
    },
    {
      url: '/Rectangle-3.png'
    },
    // {
    //   url: '/Rectangle-2.png'
    // },
    // {
    //   url: '/Rectangle-1.png'
    // },
    // {
    //   url: '/Rectangle-3.png'

    // }
  ];

  const [email, setEmail] = useState({
    fullName: "",
    email: "",
    message: "",
  })
  const [isEmpty, setIsEmpty] = useState(false);
  const checkIsEmpty1 = () => {
    if (
      !(
        email.fullName &&
        email.email &&
        email.message
      )
    ) {
      setIsEmpty(true);
      return true
    } else {
      setIsEmpty(false);
      return false
    }
  };

  const submit1 = (e) => {
    console.log(e)
    checkIsEmpty1();
    e.preventDefault();
    console.log(checkIsEmpty1())
    if (!checkIsEmpty1()) {

      // setEmail('')
      emailjs.send(
        "service_dmbx9xg",
        "template_o2k8u2i",
        email,
        "oA0fmyrBikutIIZUg"
      );
      // setIsEmpty(false)
      setEmail({
        fullName: "",
        email: "",
        message: "",
      })
      toast(" subscribed succesfully ");

    }

  };

  const onSelecctMenu = (name) => {
    setOurMenus(true);
    setSelectedMenus('Menu');
    setSelectMenu(name);
    gotoTop();
  }


  return (
    <div className='w-full bg-white '>
      <ToastContainer />
      <div className={`bg-white md:min-h-screen md:block ${ourMenus ? 'hidden' : 'block'}`} >
        {/* className={`grid ${ourMenus ? 'md:grid-cols-2' : 'grid-cols-1'}`} */}
        <section className={`flex relative`}>
          <div className={`  ${ourMenus ? 'h-screen -translate-x-0 duration-1000 w-1/2' : 'md:min-h-screen duration-1000 translate-x-0 w-full'} h-[600px]  pb-5 flex flex-col justify-center items-center object-cover md:px-0 px-5`} style={{
            // backgroundImage: `url("Background.jpg")`,
            background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%), url(Background.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}>
            <div className='flex flex-col justify-center items-center'>
              {!selectedMenus && <img className="w-[500px] object-contain mb-5" src='/Skype_Picture.png' />}
              <p className='text-white md:text-7xl text-3xl	font-normal	btterRose'>{selectedMenus ? 'Check Out' : "The pure taste of"}</p>
              {/* <p className='text-white md:text-5xl text-3xl	font-extrabold abhayaLibre mb-3'>{selectedMenus ? 'Check Out' : "The pure taste of"}</p> */}
              {!selectedMenus && <p className='text-white md:text-7xl text-3xl	font-normal	btterRose mb-2'>London</p>}
              {selectedMenus && selectedMenus === 'Menu' && <p className='text-white md:text-7xl mb-5 text-3xl	font-extrabold Chillax'>Our Menus</p>}
              {selectedMenus && selectedMenus === 'BookTable' && <p className='text-white md:text-7xl mb-5 text-3xl	font-extrabold Chillax'>Book a Table</p>}
              {/* {!selectedMenus && <p className='text-white md:text-xl text-sm	font-extrabold md:w-[540px] text-center mb-5 abhayaLibre'>Fuel Your Passion, Perk Up Your Day. Discover Exceptional Coffee Moments That Brew Memories to Savor Forever. Cheers to Life!</p>} */}
            </div>
            {/* <div className='h-36 w-80 bg-white rounded-lg p-5 mb-5'>
              <p className='text-custom-darkBlack text-lg	font-normal mb-1 Chillax'>Opening Hours</p>
              <div className='grid grid-cols-1 w-full'>
                <div className='flex flex-row justify-between items-center'>
                  <p className='text-custom-darkBlack text-base font-medium Chillax'>Mon</p>
                  <p className='text-custom-darkBlack text-base font-normal Chillax'>closed</p>
                </div>
              </div>
              <div className='grid grid-cols-1 w-full'>
                <div className='flex flex-row justify-between items-center'>
                  <p className='text-custom-darkBlack text-base font-medium Chillax'>Tue - Fri</p>
                  <p className='text-custom-darkBlack text-base font-normal Chillax'>4pm - 8pm</p>
                </div>
              </div>
              <div className='grid grid-cols-1 w-full'>
                <div className='flex flex-row justify-between items-center'>
                  <p className='text-custom-darkBlack text-base font-medium Chillax'>Sat- Sun</p>
                  <p className='text-custom-darkBlack text-base font-normal Chillax'>5pm - 11pm</p>
                </div>
              </div>
            </div> */}

            <div className='h-14 md:w-auto bg-white rounded-full flex flex-row justify-center items-center p-5'>
              <BsClock className='text-black md:mr-4 mr-2' />
              <p className={`text-custom-black hover:bg-custom-black ${selectedMenus === 'Menu' ? 'bg-custom-black text-white' : 'bg-white text-custom-black'}  rounded-3xl hover:items-center py-2 hover:justify-center hover:flex hover:text-white md:text-base text-xs font-medium md:px-4 px-2 Chillax cursor-pointer`} onClick={() => { setOurMenus(true); setSelectMenu('Starters'); setSelectedMenus('Menu') }}>Menu</p>
              {/* <p className={`text-custom-black hover:bg-custom-black  rounded-3xl hover:items-center py-2 hover:justify-center hover:flex hover:text-white md:text-base text-xs font-medium md:px-4 px-2 Chillax`}>Restaurant</p> */}
              <p className={`text-custom-black hover:bg-custom-black ${selectedMenus === 'BookTable' ? 'bg-custom-black text-white' : 'bg-white text-custom-black'}  rounded-3xl hover:items-center py-2 hover:justify-center hover:flex hover:text-white md:text-base text-xs font-medium md:px-4 px-2 pr-2 Chillax`} onClick={() => { setSelectedMenus('BookTable'); setOurMenus(true) }}>Book a Table</p>
            </div>
          </div>
          {/* {ourMenus &&  */}
          <div className={`md:block hidden absolute  right-0  ${ourMenus ? '-translate-x-0 duration-1000 w-1/2' : ' translate-x-full w-full duration-1000'}`} >
            {/* -translate-x-1 ${ourMenus && 'translate-x-0 duration-1000'} */}
            <OurMenus setOurMenus={setOurMenus} selectedMenus={selectedMenus} setSelectedMenus={setSelectedMenus} ourMenus={ourMenus} selectMenu={selectMenu} />
          </div>
          {/* } */}

        </section>

        <section className='bg-custom-darkgray md:py-10 py-5 md:px-16 px-5'>
          <div className='grid md:grid-cols-3 grid-cols-1 md:gap-10 gap-5'>
            {allCard?.map((item, i) => (<div key={i} className='bg-white overflow-hidden h-auto w-full rounded p-2 scale-100 group hover:p-0  '>
              <img className='object-cover w-full group-hover:scale-105 duration-500' src={item?.img} />
              <div className='px-5 py-5 '>
                <p className='text-custom-darkBlk text-xl	font-semibold'>{item?.name}</p>
                <p className='text-custom-lightBlack text-sm	font-normal pt-5'>{item?.desc}</p>
                {/* <button className='text-white text-xs	font-semibold bg-custom-black h-10 w-20 rounded-md'>{item?.btnName}</button> */}
              </div>
            </div>))}
          </div>
        </section >

        <section className="md:h-[500px] h-[420px] w-full flex flex-col justify-center items-center object-cover md:px-0 px-5" style={{
          // backgroundImage: `url("backgroundAboutUs.png")`,
          background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%), url(backgroundAboutUs.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
          <p className='text-white md:text-5xl text-3xl	font-bold mb-5 abhayaLibre'>About us</p>
          <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre'>Welcome to  Fresh as a daisy, where passion meets perfection in every cup. Established with a love for exceptional coffee and a commitment to creating memorable experiences, we are your go-to destination for the finest brews and warm, inviting ambiance.</p>
          {/* <p className='text-white text-base font-extrabold text-center md:w-[600px] abhayaLibre'>At Fresh As A Daisy, we pride ourselves on being a family-run business with a deep-rooted love for all things coffee (and tea of course). Our journey began with a shared passion for crafting the perfect cuppa, and it has grown into a cherished establishment where we extend that love to our wonderful customers.</p> */}
        </section>

        <section className='bg-custom-darkgray md:py-10 py-5 md:px-16 px-5'>
          <div className="">
            <Carousel

              responsive={responsive}
              autoPlay={true}
              infinite={true}
            >
              {/* itemClass='justify-center items-center' */}
              {dates.map((d, i) => (
                <div key={i} className='slider'>
                  <img className="h-[500px] w-[500px] object-cover" src={d?.url} />
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        <section className='md:h-[500px] grid md:grid-cols-2 grid-cols-1'>
          <div className='bg-[#080E0E] md:p-16 p-5 flex flex-col justify-center items-center'>
            <p className='text-white md:text-5xl text-3xl	font-bold mb-5 abhayaLibre'>Why choose us</p>
            <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre mb-5'>Quality:  finest coffee experience! Our commitment to fresh, high-quality coffee beans and artisanal bread and pastries sets us apart</p>
            <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre mb-5'>Price: perfect balance of quality and affordability. Enjoy competitively priced, high-quality coffee and fresh pastries that delight</p>
            <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre mb-5'>Excellent Customer service:  we pair premium brews with customer-friendly service to make every visit an enjoyable experience</p>
            <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre'>Lovely Environment: Our inviting, family-friendly atmosphere, creating the perfect setting for relaxation, dine-in, and convenient takeout options.</p>
          </div>
          <div className='md:h-full h-[300px]' style={{
            // backgroundImage: `url("backgroundAboutUs.png")`,
            background: ' url(backgroundChooseUs.jpg)',
            // linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}>

          </div>
        </section>

        {/* <section className="md:h-[500px] h-[420px] w-full flex flex-col justify-center items-center object-cover md:px-0 px-5" style={{
          backgroundImage: `url("backgroundAboutUs.png")`,
          background: ' url(backgroundChooseUs.jpg)',
          linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
          <p className='text-white md:text-5xl text-3xl	font-bold mb-5 abhayaLibre'>Why choose us</p>
          <p className='text-white text-base font-extrabold text-center md:w-[500px] abhayaLibre'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque eget rhoncus sem. Vivamus nec sapien eget risus luctus finibus. Nam id commodo justo.</p>
          <p className='text-white text-base font-extrabold text-center md:w-[600px] abhayaLibre'>At Fresh As A Daisy, we pride ourselves on being a family-run business with a deep-rooted love for all things coffee (and tea of course). Our journey began with a shared passion for crafting the perfect cuppa, and it has grown into a cherished establishment where we extend that love to our wonderful customers.</p>
        </section> */}

        {/* <section className='bg-custom-darkgray md:py-5 border-b'>

        </section> */}

        <section className='bg-custom-darkgray md:py-24 py-5 md:px-16 px-5'>
          <div className='grid md:grid-cols-7 grid-cols-2'>
            <div className='md:block flex flex-col justify-center items-center md:col-span-2 col-span-2'>
              <img className="w-72 object-contain" src='/Skype_Picture.png' />
              {/* <div className='flex justify-center items-center flex-col'> */}
              <p className='text-white text-[16px]	font-medium md:text-start  text-center  mt-2'>11 Mulberry Way
                South Woodford
                E18 1EB</p>
              <p className='text-white text-[16px]	font-medium  md:text-start   text-center cursor-pointer mt-2'><a href="tel:+44 7447 473438">+44 7447 473438</a></p>
              {/* </div> */}
            </div>

            <div className='md:mt-0 mt-5 '>
              <p className='text-white text-[20px]	font-bold md:mb-5 mb-2 md:text-start text-center'>Menu</p>
              <div className='grid grid-cols-2'>
                <p className='text-white text-[16px]	font-medium md:mb-2 mb-2 md:text-start text-center cursor-pointer' onClick={() => { onSelecctMenu('Starters') }}>Starters</p>
                <p className='text-white text-[16px]	font-medium md:mb-2 mb-2 md:text-start text-center cursor-pointer' onClick={() => { onSelecctMenu('Lunch') }}>Lunch</p>
                <p className='text-white text-[16px]	font-medium md:mb-2 mb-2 md:text-start text-center cursor-pointer' onClick={() => { onSelecctMenu('Dinner') }}>Dinner</p>
                <p className='text-white text-[16px]	font-medium md:mb-2 mb-2 md:text-start text-center cursor-pointer' onClick={() => { onSelecctMenu('Wine') }}>Wine</p>
                <p className='text-white text-[16px]	font-medium md:mb-2 mb-2 md:text-start text-center cursor-pointer' onClick={() => { onSelecctMenu('Drinks') }}>Drinks</p>
              </div>
            </div>
            <div className='md:col-span-2 col-span-1 md:pl-10 md:mt-0 mt-5'>
              <p className='text-white text-[20px]	font-bold	md:mb-5 mb-2 md:text-start text-center'>Book a table.</p>
              <p className='text-white text-[16px]	font-medium md:mb-5 md:text-start text-center cursor-pointer' onClick={() => { setSelectedMenus('BookTable'); setOurMenus(true); gotoTop() }}>Book now</p>
              {/* <p className='text-white text-[16px]	font-medium md:text-start  text-center  mt-2'>11 Mulberry Way
                South Woodford
                E18 1EB</p>
              <p className='text-white text-[16px]	font-medium  md:text-start   text-center cursor-pointer mt-2'><a href="tel:+44 7447 473438">+44 7447 473438</a></p>
            */}
            </div>

            <div className='col-span-2 md:mt-0 mt-5 w-full'>
              <div className='md:flex flex-col items-center hidden'>
                <p className='text-white text-[20px]	font-bold  md:text-start text-center w-[300px]'>Contact us </p>

                <input className='h-12 w-[300px] pl-2 items-center text-black mt-5' type='text' placeholder='Full name' value={email.fullName}
                  onChange={(text) => {
                    setEmail({
                      ...email,
                      fullName: text.target.value,
                    });
                  }} />
                {isEmpty && email.fullName === "" && (
                  <p className="text-red-700 mt-1 text-start w-[300px]">Full name is required</p>
                )}
                <input className='h-12 w-[300px] pl-2 items-center text-black mt-5' type='text' placeholder='Email' value={email.email}
                  onChange={(text) => {
                    setEmail({
                      ...email,
                      email: text.target.value,
                    });
                  }} />
                {isEmpty && email.email === "" && (
                  <p className="text-red-700 mt-1 text-start w-[300px]">Email is required</p>
                )}
                <textarea className='h-12 w-[300px] p-2 items-center text-black mt-5' type='text' rows={5} placeholder='Your message' value={email.message}
                  onChange={(text) => {
                    setEmail({
                      ...email,
                      message: text.target.value,
                    });
                  }} />
                {isEmpty && email.message === "" && (
                  <p className="text-red-700 mt-1 text-start w-[300px]">Message is required</p>
                )}
                <div className='flex justify-center items-center  mt-5 w-[300px]'>
                  <button className='text-black text-base	font-medium bg-custom-yellow h-10 w-24  items-center' onClick={submit1}>Send</button>
                </div>
              </div>

            </div>
            <div className='flex flex-col items-center md:col-span-1 col-span-2 md:hidden '>
              <p className='text-white text-[15px]	font-bold  md:text-start text-center w-[300px]'>Contact us </p>
              <input className='h-12 w-[300px] pl-2 items-center text-black mt-5' type='text' placeholder='Full name' value={email.fullName}
                onChange={(text) => {
                  setEmail({
                    ...email,
                    fullName: text.target.value,
                  });
                }} />
              {isEmpty && email.fullName === "" && (
                <p className="text-red-700 mt-1 text-start w-[300px]">Full name is required</p>
              )}
              <input className='h-12 w-[300px] pl-2 items-center text-black mt-5' type='text' placeholder='Email' value={email.email}
                onChange={(text) => {
                  setEmail({
                    ...email,
                    email: text.target.value,
                  });
                }} />
              {isEmpty && email.email === "" && (
                <p className="text-red-700 mt-1 text-start w-[300px]">Email is required</p>
              )}
              <textarea className='h-12 w-[300px] p-2 items-center text-black mt-5' type='text' rows={5} placeholder='Your message' value={email.message}
                onChange={(text) => {
                  setEmail({
                    ...email,
                    message: text.target.value,
                  });
                }} />
              {isEmpty && email.message === "" && (
                <p className="text-red-700 mt-1 text-start w-[300px]">Message is required</p>
              )}
              <div className='flex md:justify-start justify-center items-start mt-5 w-[300px]'>
                <button className='text-black text-base	font-medium bg-custom-yellow h-10 w-24  items-center' onClick={submit1}>Send</button>
              </div>
            </div>

            {/* </div> */}

          </div>
        </section>
      </div >
      {ourMenus && <div className={`md:hidden animate__backInLeft ${ourMenus ? 'block' : 'hidden'} `}>

        {/* <div className={`block md:hidden absolute  bottom-0  ${ourMenus ? '-translate-y-0 duration-1000 w-full' : ' translate-y-0 w-full duration-1000'}`}> */}
        <OurMenus setOurMenus={setOurMenus} setSelectedMenus={setSelectedMenus} selectedMenus={selectedMenus} ourMenus={ourMenus} selectMenu={selectMenu} />
      </div>
      }
    </div >
  )
}
