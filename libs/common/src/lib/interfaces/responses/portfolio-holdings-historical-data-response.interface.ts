import {
  HistoricalDataItem,
  PortfolioPosition
} from '@ghostfolio/common/interfaces';

export interface PortfolioHoldingWithHistoricalData extends PortfolioPosition {
  historicalData: HistoricalDataItem[];
}

export interface PortfolioHoldingsHistoricalDataResponse {
  holdings: PortfolioHoldingWithHistoricalData[];
}
