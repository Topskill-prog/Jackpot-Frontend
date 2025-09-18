import react, { useEffect, useState } from 'react'

import { TonConnectButton } from '@tonconnect/ui-react'
import { Link, RouterProvider, useNavigate } from 'react-router-dom';
import { EXCHANGE_TYPE, FEE_PERCENT } from '../constants';
import AppBar from '../components/AppBar';
import InfiniteLooper from '../components/InfiniteLoop';
import ChartComponent from '../components/Chart';

const initialData = [
    { time: '2018-12-22', value: 32.51 },
    { time: '2018-12-23', value: 31.11 },
    { time: '2018-12-24', value: 27.02 },
    { time: '2018-12-25', value: 27.32 },
    { time: '2018-12-26', value: 25.17 },
    { time: '2018-12-27', value: 28.89 },
    { time: '2018-12-28', value: 25.46 },
    { time: '2018-12-29', value: 23.92 },
    { time: '2018-12-30', value: 22.68 },
    { time: '2018-12-31', value: 22.67 },
];

function Home() {

    const navigate = useNavigate()

    const [exchangeType, setExchangeType] = useState(EXCHANGE_TYPE.BUY);

    const [inAmount, setInAmount] = useState(0);

    const [outAmount, setOutAmount] = useState(0);

    const [quote, setQuote] = useState([3, 0.5]);

    const [update, setUpdate] = useState('in');

    useEffect(() => {
        // fetch quote from onchain
    }, [])

    useEffect(() => {
        if (update == 'in') {
            setOutAmount((inAmount * quote[exchangeType] * (100 - FEE_PERCENT) / 100).toFixed(2));
        } else {
            setInAmount((outAmount / quote[exchangeType] * 100 / (100 - FEE_PERCENT)).toFixed(2));
        }
    }, [inAmount, outAmount])

    const [amountError, setAmountError] = useState(false)

    const handleSubmit = async () => {
        // send tx to blockchain

        // if success get ticket
    }

    const handleChangeExchangeType = async () => {
        setExchangeType(prev => prev ? 0 : 1);
        setInAmount(0);
    }

    return (
        <div className="page">
            <main className="main is-prevent-touch">
                <InfiniteLooper speed="4" direction="left">
                    <div className='banner mx-10 font-mono text-xl font-bold text-teal-300'>
                        @Jack won the daily jackpot!
                    </div>
                </InfiniteLooper>
                <header className="header">
                    <div className="header-left">
                        <Link to="/my-history" className="user-info is-small">
                            <div className="user-info-avatar">
                                <picture>
                                    <source srcSet="/images/logo.png" type="image/png" />
                                    <img
                                        src="/images/logo.png" />
                                </picture>
                            </div>
                            <p className='text-white'>Crypos99 <span>(CEO)</span></p>
                        </Link>
                    </div>
                    <div className="header-right">
                        <div className='user-info is-10'>
                            <img className='w-6 h-6' src="/images/diamond.svg"></img>
                            3
                            &nbsp;
                            <img src="/images/coin-icon.svg"></img>
                            5
                        </div>
                    </div>
                </header>
                <div className="content is-main bg-none">
                    <div className="user-attraction" style={{ transform: 'translateZ(0px)', opacity: 1 }}>
                        <div className="user-attraction-item" onClick={() => { navigate('/daily-jackpot') }}>
                            <div className="user-attraction-item-inner">
                                <div className={`user-attraction-item-status`}></div>
                                <picture className="is-token m-3">
                                    <source srcSet="/images/daily_jackpot.png" type="image/png" /><img
                                        className="img-responsive m-auto" src="/images/attraction/daily_jackpot.png" />
                                </picture>
                                <p>Daily Jackpot</p>
                                <div className="user-attraction-countdown">12:33:12</div>
                            </div>
                        </div>
                        <div className="user-attraction-item" onClick={() => { navigate('/monthly-jackpot') }}>
                            <div className="user-attraction-item-inner">
                                <div className={`user-attraction-item-status`}></div>
                                <picture className="is-token m-3">
                                    <source srcSet="/images/monthly_jackpot.png" type="image/png" /><img
                                        className="img-responsive m-auto" src="/images/monthly_jackpot.png" />
                                </picture>
                                <p>Monthly Jackpot</p>
                                <div className="user-attraction-countdown">12:33:00</div>
                            </div>
                        </div>
                    </div>
                    {/* <UserBalance point={point} pointPerClick={pointPerClick} /> */}
                    <div className="flex flex-col items-center justify-center gap-8 lg:gap-16 w-full">
                        <div className='w-full flex flex-col justify-center items-center gap-x-4 lg:gap-x-8 rounded-2xl p-2 mt-2'>
                            <ChartComponent data={initialData} />
                            <h3 className='text-2xl font-bold text-white my-8'>
                                Swap For Tickets!
                            </h3>
                            <div className='flex flex-col items-center justify-center px-6 w-full'>
                                <div className={`flex flex-row justify-center w-full h-[80px] rounded ${amountError ? 'border-red-600' : 'border-gray-600'} border`}>
                                    <div className='relative flex flex-col justify-start w-3/4 h-full border-gray-600 border-r-2 bg-blue-900'>
                                        <div className='absolute top-1 left-3 flex items-center'>
                                            <label className='text-gray-100 text-sm'>
                                                You Send
                                            </label>
                                        </div>
                                        <input type='number' className='border-none outline-none bg-[#1D1C17] focus:outline-none text-2xl pt-6 pl-3  w-full h-full' value={inAmount} onChange={(e) => { setUpdate('in'); setInAmount(e.target.value); setAmountError(e.target.value < 1); }} onTouchStart={() => { setAmountError(false); }}></input>
                                    </div>
                                    <div className='flex flex-row justify-between w-1/4 h-full'>
                                        <div className='flex flex-row items-center justify-around w-full'>
                                            <img src={`/images/${exchangeType ? 'token.png' : 'ton.svg'}`} className='w-[40px] h-[40px] rounded-full'></img>
                                            {/* <label className='text-lg'>{!exchangeType ? 'TON' : "JAC"}</label> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='w-full flex flex-row pl-6'>
                                <div className='flex flex-col items-start justify-center ml-4 py-2 border-l-2 border-gray-600 gap-y-2'>
                                    <div className='px-2 btn-box relative'>
                                        <button className='border-dotted border-b-2 text-xs focus:outline-none bg-transparent'>5% Fee for Jackpot</button>
                                    </div>
                                    <div className='px-2 btn-box relative'>
                                        <button className='border-dotted border-b-2 text-xs focus:outline-none bg-transparent'>Ticket Price: 0.2 Ton</button>
                                    </div>
                                </div>
                                <div className='flex flex-1 items-center justify-center'>
                                    <img className='w-10' src='/images/swap.png' onClick={handleChangeExchangeType} />
                                </div>
                            </div>
                            <div className='flex flex-col items-center justify-center px-6 w-full'>
                                <div className={`flex flex-row justify-center w-full h-[80px] rounded ${amountError ? 'border-red-600' : 'border-gray-600'} border`}>
                                    <div className='relative flex flex-col justify-start w-3/4 h-full border-gray-600 border-r-2 bg-blue-900'>
                                        <div className='absolute top-1 left-3 flex items-center'>
                                            <label className='text-gray-100 text-sm'>
                                                You Get <span className='font-bold text-green-700 px-2'>{exchangeType == EXCHANGE_TYPE.BUY ? Math.floor(inAmount / 0.2) : Math.floor(outAmount / 0.2)}</span>Tickets
                                            </label>
                                        </div>
                                        <input type='number' className='border-none outline-none bg-[#1D1C17] focus:outline-none text-2xl pt-6 pl-3  w-full h-full' value={outAmount} onChange={(e) => { setUpdate('out'); setOutAmount(e.target.value); setAmountError(e.target.value < 1); }} onTouchStart={() => { setAmountError(false); }}></input>
                                    </div>
                                    <div className='flex flex-row justify-between w-1/4 h-full'>
                                        <div className='flex flex-row items-center justify-around w-full'>
                                            <img src={`/images/${!exchangeType ? 'token.png' : 'ton.svg'}`} className='w-[40px] h-[40px] rounded-full'></img>
                                            {/* <label className='text-lg'>{exchangeType ? 'TON' : "JAC"}</label> */}
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-row justify-between w-full my-4'>
                                    <button className='bg-transparent border border-white rounded-full'>
                                        10
                                    </button>
                                    <button className='bg-transparent border border-white rounded-full'>
                                        20
                                    </button>
                                    <button className='bg-transparent border border-white rounded-full'>
                                        50
                                    </button>
                                </div>
                            </div>
                            {/* <a className='mt-8' href='/step-form'> */}
                            <div className="flex justify-center m-4">
                                <button className="button button-primary w-[230px] text-white" type="button" onClick={handleSubmit}>
                                    <p className="font-sans text-lg font-normal text-fetch-dark-blue">{exchangeType == EXCHANGE_TYPE.BUY ? 'BUY' : 'SELL'}</p>
                                </button>
                            </div>
                            {/* </a> */}
                        </div>
                    </div>
                </div>
            </main>
            <AppBar />
        </div>
    )
}

export default Home
