export type Currency = 'USD' |'ETH' | 'BTC';

export interface TokenMeta {
    symbol: Currency;
    label: string;
    icon?: string;
}
