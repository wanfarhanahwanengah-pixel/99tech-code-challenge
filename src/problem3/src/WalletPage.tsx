/**
 * Problem 3 – Messy React
 *
 * Issues & Anti-patterns:
 *
 * 1. getPriority recreated on every render
 *    - Defined inside component, causing unnecessary re-creation.
 *    - Should be moved outside.
 *
 * 2. Undefined variable used in filter logic
 *    - `lhsPriority` is not defined, causing bugs.
 *
 * 3. Incorrect filtering condition
 *    - The logic is inverted.
 *    - Expected behavior is to exclude zero or negative balances not keeping empty balance.
 *
 * 4. Repeated priority computation during sorting
 *    - getPriority is called multiple times per item.
 *    - Can be precomputed once per balance before sorting.
 *
 * 5. Dead code: formattedBalances
 *    - Mapped value is never called/used.
 *
 * 6. Using array index as React key
 *    - Can cause incorrect reconciliation and UI bugs.
 *
 * 7. Weak TypeScript typing
 *    - `any` used for blockchain.
 *    -  When using 'any' as a type and no type safety, this allows runtime bugs.
 */

import { useMemo } from 'react';
import type { WalletBalance } from './types/wallet';

const PRIORITY_MAP: Record<string, number> = {
    Osmosis: 100,
    Ethereum: 50,
    Arbitrum: 30,
    Zilliqa: 20,
    Neo: 20,
};

const getPriority = (blockchain: string): number => {
    return PRIORITY_MAP[blockchain] ?? -99;
};

//1. below I corrected the filtering logic only valid blockchains with positive balances are included.
//2. sort balances by desc, so higher priority will appear 1st.
const WalletPage = () => {
    const balances: WalletBalance[] = [];

    const sortedBalances = useMemo(() => {
        return balances
            .filter(
                (balance) =>
                    getPriority(balance.blockchain) > -99 && balance.amount > 0
            )
            .sort(
                (a, b) =>
                    getPriority(b.blockchain) - getPriority(a.blockchain)
            );
    }, [balances]);

    return (
        <div>
            {sortedBalances.map((balance) => (
                <div key={balance.currency}>
                    {balance.currency}: {balance.amount}
                </div>
            ))}
        </div>
    );
};

export default WalletPage;


