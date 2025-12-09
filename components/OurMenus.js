import React, { useEffect, useState } from 'react'
import { RxCross2 } from 'react-icons/rx'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from "@emailjs/browser";


const storters = [
    {
        img: '/coffeeImage-7.jpg',
        // logo: '/ri_leaf-line.svg',
        name: 'Espresso',
        desc: 'A concentrated coffee brewed by forcing hot water through finely-ground coffee.',
        rs: '$29',
    },
    {
        img: '/coffeeImage-8.jpg',
        name: 'Americano',
        desc: 'Made by diluting a shot of espresso with hot water.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-9.jpg',
        name: 'Latte',
        desc: 'A combination of espresso and steamed milk, usually topped with a small amount of milk foam.',
        rs: '$5.00',
    },
    {
        img: '/coffeeImage-10.jpg',
        name: 'Cappuccino',
        desc: 'Equal parts of espresso, steamed milk, and milk foam',
        rs: '$45.00',
    },
    {
        img: '/coffeeImage-11.jpg',
        name: 'Macchiato',
        desc: 'Espresso with just a small amount of milk, resulting in a strong coffee flavor',
        rs: '$35.00',
    },
    {
        img: '/coffeeImage-12.jpg',
        name: 'Flat White',
        desc: 'Similar to a latte but with a higher coffee-to-milk ratio',
        rs: '$20.00',
    },
    {
        img: '/coffeeImage-13.jpg',
        name: 'Mocha',
        desc: 'Espresso mixed with steamed milk, chocolate syrup, and topped with whipped cream.',
        rs: '$25.00',
    },
    {
        img: '/coffeeImage-14.jpg',
        name: 'Affogato',
        desc: ' A dessert-like treat featuring a scoop of vanilla ice cream "drowned"',
        rs: '$15.00',
    },
    {
        img: '/coffeeImage-15.jpg',
        name: 'Drip Coffee',
        desc: 'Brewed by pouring hot water over ground coffee beans contained in a filter.',
        rs: '$10.00',
    }
]





const storters1 = [
    {
        img: '/Rectangle-3.png',
        name: 'American Breakfast',
        desc: 'Scrambled eggs, crispy bacon strips, golden hash browns, and toasted bread.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-16.jpg',
        name: 'Eggs Benedict',
        desc: 'Poached eggs on toasted English muffins with Canadian bacon, hollandaise sauce, and a sprinkle of chives.',
        rs: '$39',
    },
    {
        img: '/coffeeImage-17.jpg',
        name: 'Pancake Stack',
        desc: 'Fluffy pancakes served with butter, maple syrup, and your choice of fresh berries or sliced bananas.',
        rs: '$15.00',
    },
    {
        img: '/coffeeImage-18.jpg',
        name: 'Avocado Toast',
        desc: 'Sliced avocado on toasted whole-grain bread, topped with cherry tomatoes.',
        rs: '$29',
    },
    {
        img: '/coffeeImage-19.jpg',
        name: 'Greek Yogurt Parfait',
        desc: 'Creamy Greek yogurt layered with granola, mixed berries, and honey, served in a tall glass.',
        rs: '$25',
    },
    {
        img: '/coffeeImage-6.png',
        name: 'Vegetable Omelette',
        desc: 'Three-egg omelette filled with sautéed mushrooms, bell peppers, onions, spinach, and cheese.',
        rs: '$5.00',
    },
]

const lunch1 = [
    {
        img: '/coffeeImage-19.jpg',
        name: 'Club Sandwich',
        desc: 'Triple-decker delight featuring layers of roasted turkey, crispy bacon, lettuce, tomato, and mayonnaise, served with a side of fries or mixed greens.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-20.jpg',
        name: 'Caprese Panini',
        desc: 'Fresh mozzarella, ripe tomatoes, basil pesto, and balsamic glaze pressed between slices of ciabatta bread. Served warm with a side salad.',
        rs: '$39',
    },
    {
        img: '/coffeeImage-13.jpg',
        name: 'Grilled Veggie Wrap',
        desc: 'Grilled zucchini, bell peppers, eggplant, and hummus wrapped in a soft tortilla.',
        rs: '$12.00',
    },
    {
        img: '/coffeeImage-8.jpg',
        name: 'Grilled Chicken Caesar Salad',
        desc: 'Grilled chicken breast, crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing. A classic favorite.',
        rs: '$20',
    },
    {
        img: '/coffeeImage-18.jpg',
        name: 'Quinoa Salad',
        desc: 'Nutritious quinoa mixed with colorful bell peppers, cucumber, cherry tomatoes, feta cheese, and a lemon vinaigrette. Light and satisfying.',
        rs: '$5.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-11.jpg',
        name: 'Asian Chicken Salad',
        desc: 'Sliced grilled chicken, mixed greens, mandarin oranges, sliced almonds, and sesame ginger dressing. A fusion of flavors.',
        rs: '$29',
    },
]

const dinner1 = [
    {
        img: '/coffeeImage-20.jpg',
        name: 'Bruschetta Trio',
        desc: 'Classic tomato and basil, olive tapenade, and roasted red pepper bruschettas served on toasted baguette slices.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-19.jpg',
        name: 'Stuffed Mushrooms',
        desc: 'Mushrooms stuffed with a savory blend of herbs, breadcrumbs, and cheese, baked to perfection.',
        rs: '$29',
    },
    {
        img: '/coffeeImage-13.jpg',
        name: 'Crispy Calamari',
        desc: 'Lightly breaded and fried calamari rings served with marinara sauce and lemon wedges.',
        rs: '$5.00',
    },
]

const wine1 = [
    {
        img: '/coffeeImage-1.png',
        name: 'Cabernet Sauvignon',
        desc: 'Rich and full-bodied with notes of blackberry, plum, and oak. Perfectly paired with red meats and hearty dishes.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-25.jpg',
        name: 'Merlot',
        desc: 'Smooth and velvety, featuring flavors of cherry, chocolate, and spice. A versatile choice that complements pasta, poultry, and roasted vegetables.',
        rs: '$29',
    },
    {
        img: '/coffeeImage-2.png',
        name: 'Pinot Noir',
        desc: 'Elegant and light-bodied, with hints of red berries and earthy undertones. Ideal with grilled salmon, roasted chicken, and mushroom dishes.',
        rs: '$5.00',
    },
]

const drinks1 = [
    {
        img: '/coffeeImage-21.jpg',
        name: 'Hot Tea',
        desc: 'A selection of premium loose-leaf teas, including classics like Earl Grey, English Breakfast, and Chamomile.',
        rs: '$8.00',
        // rs1: '$5.00',
    },
    {
        img: '/coffeeImage-22.jpg',
        name: 'Iced Tea',
        desc: 'Refreshing iced teas in flavors like peach, raspberry, and green tea, served sweetened or unsweetened.',
        rs: '$29',
    },
    {
        img: '/coffeeImage-23.jpg',
        name: 'Chai Latte',
        desc: 'Spiced black tea mixed with steamed milk and a blend of aromatic spices, creating a cozy and flavorful drink.',
        rs: '$5.00',
    },
    {
        img: '/coffeeImage-24.jpg',
        name: 'Matcha Latte',
        desc: 'Japanese green tea powder whisked with hot water and steamed milk, offering a vibrant and earthy taste.',
        rs: '$23',
    },
]


function ourMenus(props) {
    console.log(props)
    const [selectedMenu, setSelectedMenu] = useState('Starters');
    const [isEmpty, setIsEmpty] = useState(false);
    const [userDetail, setUserDetail] = useState({
        fullName: "",
        mobileNumber: "",
        numberOfPeople: "",
        date: "",
    });
    const [mainMenu, setMainMenu] = useState(storters)
    const [mainMenu1, setMainMenu1] = useState(storters1)

    useEffect(() => {
        setSelectedMenu(props.selectMenu)
        switch (props.selectMenu) {
            case 'Starters':
                {
                    setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                        setMainMenu(storters)
                        setMainMenu1(storters1)
                    }, 500);
                }
                break;
            case 'Lunch':
                {
                    setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                        setMainMenu(lunch1)

                    }, 500);
                }
                break;
            case 'Dinner':
                {
                    setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                        setMainMenu(dinner1)

                    }, 500);
                }
                break;
            case 'Wine':
                {
                    setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                        setMainMenu(wine1)

                    }, 500);
                }
                break;
            case 'Drinks':
                {
                    setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                        setMainMenu(drinks1)

                    }, 500);
                }
                break;

            default: {
                setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                    setMainMenu(storters)
                    setMainMenu1(storters1)
                }, 500);
            }
                break;
        }
    }, [props])

    const checkIsEmpty = () => {
        console.log(userDetail.mobileNumber,
            userDetail.fullName,
            userDetail.numberOfPeople)
        if (
            !(
                userDetail.mobileNumber &&
                userDetail.fullName &&
                userDetail.numberOfPeople &&
                userDetail.date
            )
        ) {
            setIsEmpty(true);
            return true
        } else {
            setIsEmpty(false);
            return false
        }
    };



    const submit = (e) => {
        checkIsEmpty();
        e.preventDefault();
        console.log(checkIsEmpty())
        if (checkIsEmpty()) {
            return
        }
        if (new Date().getTime() > new Date(userDetail.date).getTime()) {
            toast("Invlid your booking date");
            return
        }

        emailjs.send(
            "service_dmbx9xg",
            "template_0ushfsl",
            userDetail,
            "oA0fmyrBikutIIZUg"
        );
        setUserDetail({
            fullName: "",
            mobileNumber: "",
            numberOfPeople: "",
            date: "",
        })
        toast("Booking created succesfully");
        // props.toaster({
        //     type: "success",
        //     message: "succesfully saved",
        // });
    };

    const getname = () => {
        switch (selectedMenu) {
            case 'Starters':
                return 'Starters'
                break;
            case 'Lunch':
                return 'Items'
                break;
            case 'Dinner':
                return 'Items'
                break;
            case 'Wine':
                return 'Drinks'
                break;
            case 'Drinks':
                return 'Drinks'
                break;

            default: 'Starters'
                break;
        }
    }

    const closeMenu = () => {
        props.setOurMenus(false);
        setTimeout(() => {
            props.setSelectedMenus('')
        }, 1000);

    }


    return (
        <section className={` md:h-screen h-auto w-full overflow-y-scroll no-scrollbar`}>
            {/* fixed inset-0 transition-transform duration-300 transform  ${props.ourMenus ? 'translate-x-0' : 'translate-x-full'} */}
            {props.selectedMenus === 'Menu' && <div className=' min-h-screen bg-custom-darkgray py-[24px] md:px-[32px] px-5 gap-10'>
                <div className='flex items-center md:justify-center relative'>
                    <p className={`${selectedMenu === 'Starters' ? 'text-custom-yellow' : 'text-white'} md:text-base text-xs font-normal Chillax cursor-pointer`} onClick={() => {
                        setSelectedMenu('Starters'); setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                            setMainMenu(storters)
                            setMainMenu1(storters1)
                        }, 500);
                    }}>Starters</p>
                    <p className={`${selectedMenu === 'Lunch' ? 'text-custom-yellow' : 'text-white'} md:text-base text-xs font-normal md:pl-[48px] md:px-0 px-5 Chillax cursor-pointer`} onClick={() => {
                        setSelectedMenu('Lunch'); setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                            setMainMenu(lunch1)
                            // setMainMenu1(storters1)
                        }, 500);
                    }}>Lunch</p>
                    <p className={`${selectedMenu === 'Dinner' ? 'text-custom-yellow' : 'text-white'} md:text-base text-xs font-normal md:pl-[48px] Chillax cursor-pointer`} onClick={() => {
                        setSelectedMenu('Dinner'); setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                            setMainMenu(dinner1)
                            // setMainMenu1(storters1)
                        }, 500);
                    }}>Dinner</p>
                    <p className={`${selectedMenu === 'Wine' ? 'text-custom-yellow' : 'text-white'} md:text-base text-xs font-normal md:pl-[48px] md:px-0 px-5 Chillax cursor-pointer`} onClick={() => {
                        setSelectedMenu('Wine'); setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                            setMainMenu(wine1)
                            // setMainMenu1(storters1)
                        }, 500);
                    }}>Wine</p>
                    <p className={`${selectedMenu === 'Drinks' ? 'text-custom-yellow' : 'text-white'} md:text-base text-xs font-normal md:pl-[48px] Chillax cursor-pointer`} onClick={() => {
                        setSelectedMenu('Drinks'); setMainMenu([]); setMainMenu1([]); setTimeout(() => {
                            setMainMenu(drinks1)
                            // setMainMenu1(storters1)
                        }, 500);
                    }}>Drinks</p>
                    <div className='flex justify-end items-end absolute right-0'>
                        <RxCross2 className='text-white md:h-7 h-5 md:w-7 w-5 cursor-pointer' onClick={() => { closeMenu() }} />
                    </div>
                </div>

                <div className='md:py-16 py-10 md:px-10'>
                    <div>
                        <p className='text-custom-yellow text-5xl font-normal mb-10 btterRose'>{getname()}</p>
                        {mainMenu?.map((item, i) => (<div key={i} className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex '>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src={item?.img} />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>{item?.name}</p>
                                        <img className='ml-5' src={item?.logo} />
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>{item?.desc}</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal Chillax'>{item?.rs}</p>
                            </div>
                        </div>))}

                        {/* <div className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg  mr-5' src='/coffeeImage-1.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex flex-row col-span-2 justify-end'>
                                <p className='text-white md:text-xl font-normal opacity-[0.6] Chillax'>$8.00</p>
                                <p className='text-white md:text-xl text-sm font-normal  ml-5 Chillax'>$5.00</p>
                            </div>
                        </div>


                        <div className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-2.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal'>$5.00</p>
                            </div>
                        </div> */}

                        {/* 
                        <div className='grid grid-cols-7 mb-10 border rounded-lg  md:p-5 p-3 border-custom-yellow relative'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-2.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal Chillax'>$5.00</p>
                            </div>
                            <button className='text-custom-darkBlack text-sm font-normal bg-custom-yellow w-40 md:h-10 h-7 rounded-md absolute md:top-[-20px] top-[-18px] right-[20px] Chillax'>Starter of the Day</button>
                        </div> */}
                    </div>

                    {mainMenu1.length > 0 && <div>
                        <p className='text-custom-yellow text-5xl font-normal mb-10 md:pt-10 btterRose'>Breakfast</p>
                        {mainMenu1?.map((data, i) => (<div key={i} className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src={data?.img} />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>{data?.name}</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>{data?.desc}</p>
                                </div>
                            </div>
                            <div className='flex flex-row col-span-2 justify-end'>
                                <p className='text-white md:text-xl text-sm  font-normal opacity-[0.6] Chillax'>{data?.rs}</p>
                                {/* <p className='text-white md:text-xl text-sm font-normal  ml-5 Chillax'>$5.00</p> */}
                            </div>
                        </div>))}

                        {/* <div className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-4.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal'>$29</p>
                            </div>
                        </div>


                        <div className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-5.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal'>$5.00</p>
                            </div>
                        </div> */}

                        {/* <div className='grid grid-cols-7 mb-10 border rounded-lg  md:p-5 p-3 border-custom-yellow relative'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-5.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal'>$5.00</p>
                            </div>
                            <button className='text-custom-darkBlack text-sm font-normal bg-custom-yellow w-40 md:h-10 h-7 rounded-md absolute md:top-[-20px] top-[-18px] right-[20px] Chillax'>Lunch of the Day</button>
                        </div> */}

                        {/* <div className='grid grid-cols-7 mb-10'>
                            <div className='col-span-5 flex'>
                                <img className='h-16 w-16 object-cover rounded-lg mr-5' src='/coffeeImage-6.png' />
                                <div>
                                    <div className='flex flex-row  items-center'>
                                        <p className='text-white md:text-lg text-sm font-normal abhayaLibre'>Lorem Text</p>
                                    </div>
                                    <p className='text-white md:text-base text-xs font-normal opacity-[0.6] Chillax'>Lorem ipsum dolor sit amet, consectetur</p>
                                </div>
                            </div>
                            <div className='flex justify-end col-span-2'>
                                <p className='text-white md:text-lg text-sm font-normal'>$29</p>
                            </div>
                        </div> */}
                    </div>}
                </div>
            </div>}


            {props.selectedMenus === 'BookTable' && <div className=' h-screen bg-custom-darkgray py-[24px] md:px-[32px] px-5 flex flex-col justify-center items-center relative'>
                <div className='flex justify-end items-end absolute right-3 top-3'>
                    <RxCross2 className='text-white md:h-7 h-5 md:w-7 w-5 cursor-pointer' onClick={() => { closeMenu() }} />
                </div>
                <div className='md:p-10 rounded-2xl w-full' >
                    {/* style={{
                    // backgroundImage: `url("Background.jpg")`,
                    background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%), url(Background.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }} */}
                    <p className='text-custom-yellow md:text-6xl text-6xl font-normal btterRose text-center'>Book a Table</p>
                    <input className='outline-0 px-5 h-12 w-full mt-5 rounded-md bg-transparent  text-white border-2 border-custom-yellow' type='text' placeholder='Full Name' value={userDetail.fullName} onChange={(text) => {
                        setUserDetail({
                            ...userDetail,
                            fullName: text.target.value,
                        });
                    }} />
                    {isEmpty && userDetail.fullName === "" && (
                        <p className="text-red-700 mt-1">Full Name is required</p>
                    )}
                    <input className='outline-0 px-5 h-12 w-full mt-5 rounded-md bg-transparent text-white border-2 border-custom-yellow' type='number' placeholder='Mobile Number' value={userDetail.mobileNumber} onChange={(text) => {
                        setUserDetail({
                            ...userDetail,
                            mobileNumber: text.target.value,
                        });
                    }} />
                    {isEmpty && userDetail.mobileNumber === "" && (
                        <p className="text-red-700 mt-1">Mobile Number is required</p>
                    )}

                    <input className='outline-0 px-5 h-12 w-full mt-5 rounded-md bg-transparent text-white border-2 border-custom-yellow' type='text' placeholder='Number of People' value={userDetail.numberOfPeople} onChange={(text) => {
                        setUserDetail({
                            ...userDetail,
                            numberOfPeople: text.target.value,
                        });
                    }} />
                    {isEmpty && userDetail.numberOfPeople === "" && (
                        <p className="text-red-700 mt-1">Number of People is required</p>
                    )}

                    <input className={`outline-0 px-5 h-12 w-full mt-5 rounded-md bg-transparent ${userDetail.date ? 'text-white' : 'text-gray-400'} border-2 border-custom-yellow`} type='date' placeholder='Date' value={userDetail.date} onChange={(text) => {
                        setUserDetail({
                            ...userDetail,
                            date: text.target.value,
                        });
                    }} />
                    {isEmpty && userDetail.date === "" && (
                        <p className="text-red-700 mt-1">Date is required</p>
                    )}
                    <div className='flex justify-center mt-5'>
                        <button className='text-black text-base	font-medium bg-custom-yellow h-10 w-48 items-center rounded-lg' onClick={submit}>Book</button>
                    </div>
                </div>
            </div>}
            <ToastContainer />
        </section>
    )
}

export default ourMenus