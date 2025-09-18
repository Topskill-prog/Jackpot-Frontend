import { useEffect, useState } from "react";

export const AppDataContext = createContext({
});

export const AppDataProvider = ({ children }) => {

    const [dailyTickets, setDailyTickets] = useState([0, 0]);
    const [monthlyTickets, setMonthlyTickets] = useState([0, 0]);
    const [dailyWinner, setDailyWinner] = useState('');
    const [monthlyWinner, setMonthlyWinner] = useState('');

    useEffect(() => {
        // fetch data from onchain
    }, [])

    return (
        <AppDataContext.Provider value={{
            dailyTickets,
            setDailyTickets,
            monthlyTickets,
            setMonthlyTickets,
            dailyWinner,
            monthlyWinner
        }}>
            {children}
        </AppDataContext.Provider>
    );
}