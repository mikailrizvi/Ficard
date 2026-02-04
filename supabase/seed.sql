-- ============================================
-- FICARD SEED DATA
-- Initial content for tracks, blocks, decks, and cards
-- ============================================

-- ============================================
-- CAREER TRACKS
-- ============================================
INSERT INTO public.tracks (id, title, slug, description, difficulty, estimated_hours, color, is_active) VALUES
    ('11111111-1111-1111-1111-111111111111', 'Basics to Quant', 'quant', 
     'Master the quantitative skills needed for a career in algorithmic trading, risk management, and quantitative research.',
     'advanced', 120, '#8b5cf6', true),
    ('22222222-2222-2222-2222-222222222222', 'Investment Banking', 'ib',
     'Learn financial modeling, valuation techniques, and deal structuring for M&A and capital markets.',
     'intermediate', 80, '#06b6d4', true),
    ('33333333-3333-3333-3333-333333333333', 'Strategy Consulting', 'consulting',
     'Develop frameworks for business strategy, market analysis, and problem-solving used by top consulting firms.',
     'intermediate', 60, '#f97316', true);

-- ============================================
-- CURRICULUM BLOCKS (Lessons)
-- ============================================

-- Quant Track Blocks
INSERT INTO public.blocks (id, track_id, title, slug, content, summary, order_index, estimated_minutes) VALUES
    ('b1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111',
     'SQL Fundamentals', 'sql',
     '# SQL Fundamentals for Quants

SQL is the backbone of data analysis in quantitative finance. Whether you''re pulling trade data, analyzing market patterns, or building models, you need to be fluent in SQL.

## Key Concepts

### SELECT Statements
```sql
SELECT symbol, price, volume
FROM trades
WHERE trade_date = ''2024-01-15''
ORDER BY volume DESC;
```

### Aggregations
```sql
SELECT symbol, 
       AVG(price) as avg_price,
       SUM(volume) as total_volume
FROM trades
GROUP BY symbol
HAVING SUM(volume) > 1000000;
```

### Window Functions
Window functions are critical for time-series analysis:
```sql
SELECT symbol, trade_date, price,
       LAG(price) OVER (PARTITION BY symbol ORDER BY trade_date) as prev_price,
       price - LAG(price) OVER (PARTITION BY symbol ORDER BY trade_date) as price_change
FROM daily_prices;
```

## Practice Exercise
Write a query to find the top 10 stocks by average daily volume over the past 30 days.',
     'Learn essential SQL skills for financial data analysis', 1, 45),
    
    ('b1111111-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111',
     'Probability & Statistics', 'probability',
     '# Probability & Statistics for Quants

A strong foundation in probability theory is essential for understanding financial models and risk management.

## Key Distributions

### Normal Distribution
The normal distribution (Gaussian) is fundamental to finance:
- Stock returns are often modeled as normally distributed
- Used in Black-Scholes option pricing
- Central to VaR calculations

### Log-Normal Distribution
Stock prices (not returns) follow a log-normal distribution:
- Prices cannot go negative
- Right-skewed distribution
- Models multiplicative price changes

## Expected Value and Variance
For a random variable X:
- E[X] = Expected value (mean)
- Var(X) = E[(X - μ)²] = σ²
- For portfolio: E[aX + bY] = aE[X] + bE[Y]

## Key Theorems
1. **Law of Large Numbers**: Sample mean converges to expected value
2. **Central Limit Theorem**: Sum of independent random variables approaches normal distribution',
     'Master probability concepts used in quantitative finance', 2, 60),

    ('b1111111-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111',
     'Stochastic Calculus', 'stochastic',
     '# Introduction to Stochastic Calculus

Stochastic calculus is the mathematical framework for modeling random processes in finance.

## Brownian Motion
Brownian motion W(t) has these properties:
1. W(0) = 0
2. Independent increments
3. W(t) - W(s) ~ N(0, t-s) for t > s
4. Continuous paths

## Itô''s Lemma
For a function f(S,t) where S follows dS = μSdt + σSdW:

df = (∂f/∂t + μS∂f/∂S + ½σ²S²∂²f/∂S²)dt + σS∂f/∂S dW

This is the foundation of derivative pricing!

## Geometric Brownian Motion
Stock prices are modeled as:
dS = μSdt + σSdW

Solution: S(t) = S(0)exp((μ - σ²/2)t + σW(t))',
     'Learn the mathematics behind derivative pricing', 3, 90);

-- IB Track Blocks
INSERT INTO public.blocks (id, track_id, title, slug, content, summary, order_index, estimated_minutes) VALUES
    ('b2222222-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222',
     'Financial Accounting', 'accounting',
     '# Financial Accounting Fundamentals

Understanding financial statements is the foundation of investment banking.

## The Three Financial Statements

### Income Statement
Shows profitability over a period:
- Revenue (Top Line)
- COGS → Gross Profit
- Operating Expenses → Operating Income (EBIT)
- Interest & Taxes → Net Income (Bottom Line)

### Balance Sheet
Snapshot of financial position:
**Assets = Liabilities + Equity**

### Cash Flow Statement
- Operating Cash Flow (CFO)
- Investing Cash Flow (CFI)
- Financing Cash Flow (CFF)

## Key Metrics
- Gross Margin = Gross Profit / Revenue
- Operating Margin = EBIT / Revenue
- Net Margin = Net Income / Revenue
- ROE = Net Income / Shareholders'' Equity',
     'Master the three financial statements', 1, 60),

    ('b2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222',
     'Valuation Methods', 'valuation',
     '# Valuation Methods

Learn the core approaches to valuing companies.

## DCF (Discounted Cash Flow)
Enterprise Value = Σ FCF/(1+WACC)^t + Terminal Value/(1+WACC)^n

### Steps:
1. Project free cash flows (5-10 years)
2. Calculate WACC (discount rate)
3. Determine terminal value
4. Discount to present value

## Comparable Companies
Value based on trading multiples:
- EV/EBITDA
- EV/Revenue
- P/E Ratio

## Precedent Transactions
Value based on M&A deals:
- Control premium included
- Look at similar transactions in the industry',
     'Learn DCF, comps, and precedent transactions', 2, 75);

-- Consulting Track Blocks
INSERT INTO public.blocks (id, track_id, title, slug, content, summary, order_index, estimated_minutes) VALUES
    ('b3333333-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333',
     'Case Frameworks', 'frameworks',
     '# Consulting Case Frameworks

Frameworks provide structure for solving business problems.

## Profitability Framework
Revenue - Costs = Profit
- Revenue = Price × Quantity
- Costs = Fixed + Variable

## Market Entry Framework
1. Market Attractiveness
   - Size, growth, competition
2. Company Fit
   - Capabilities, synergies
3. Entry Strategy
   - Organic, M&A, partnership

## 3C Framework
- Company: Strengths, weaknesses
- Customers: Segments, needs
- Competitors: Market share, strategy

## Porter''s Five Forces
1. Supplier power
2. Buyer power
3. Threat of new entrants
4. Threat of substitutes
5. Competitive rivalry',
     'Master essential consulting frameworks', 1, 45),

    ('b3333333-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333',
     'Market Sizing', 'market-sizing',
     '# Market Sizing

Estimate the size of any market with structured thinking.

## Top-Down Approach
Start with a large number and narrow down:
- Total population → Target demographic → Adoption rate → Price

## Bottom-Up Approach
Build from unit economics:
- # of locations × customers/day × avg purchase × 365 days

## Example: Coffee Shop Revenue in NYC
**Top-Down:**
- NYC population: 8M
- Adults who drink coffee: 60% = 4.8M
- Buy from coffee shops: 40% = 1.92M
- Average 3x/week = 5.76M cups/week
- At $5 = $29M/week, $1.5B/year

**Key Tips:**
1. State your assumptions clearly
2. Round numbers for mental math
3. Sense-check your answer',
     'Learn to size any market in 10 minutes', 2, 30);

-- ============================================
-- FLASHCARD DECKS
-- ============================================
INSERT INTO public.decks (id, title, slug, description, category, color, is_public) VALUES
    ('d1111111-1111-1111-1111-111111111111', 'General Finance', 'general-finance',
     'Core concepts in corporate finance, time value of money, and financial statements.',
     'Foundation', '#0c85ff', true),
    ('d2222222-2222-2222-2222-222222222222', 'Accounting', 'accounting',
     'Financial accounting principles, income statements, balance sheets, and cash flows.',
     'Foundation', '#22c55e', true),
    ('d3333333-3333-3333-3333-333333333333', 'Derivatives', 'derivatives',
     'Options, futures, swaps, and other derivative instruments with pricing models.',
     'Advanced', '#8b5cf6', true),
    ('d4444444-4444-4444-4444-444444444444', 'Valuation', 'valuation',
     'DCF, comparables, precedent transactions, and other valuation methodologies.',
     'Core', '#f97316', true),
    ('d5555555-5555-5555-5555-555555555555', 'Probability & Stats', 'probability',
     'Probability theory, statistical inference, and quantitative methods.',
     'Quantitative', '#06b6d4', true);

-- ============================================
-- FLASHCARDS
-- ============================================

-- General Finance Cards
INSERT INTO public.cards (id, deck_id, front_text, back_text, tags, is_ai_generated) VALUES
    ('c0000001-0000-0000-0000-000000000001', 'd1111111-1111-1111-1111-111111111111',
     'What is the formula for Present Value?',
     'PV = FV / (1 + r)^n

Where:
• PV = Present Value
• FV = Future Value
• r = Discount Rate
• n = Number of Periods',
     ARRAY['TVM', 'fundamentals'], false),
    
    ('c0000002-0000-0000-0000-000000000002', 'd1111111-1111-1111-1111-111111111111',
     'What is the difference between Enterprise Value and Equity Value?',
     'Enterprise Value (EV) = Equity Value + Net Debt

• Equity Value represents value to shareholders only
• EV represents value to all capital providers (debt + equity)
• EV is used for EV/EBITDA multiples
• Equity Value is used for P/E ratios',
     ARRAY['valuation', 'fundamentals'], false),

    ('c0000003-0000-0000-0000-000000000003', 'd1111111-1111-1111-1111-111111111111',
     'What is WACC and how is it calculated?',
     'WACC = Weighted Average Cost of Capital

WACC = (E/V × Re) + (D/V × Rd × (1-T))

Where:
• E = Equity value, D = Debt value, V = E + D
• Re = Cost of equity
• Rd = Cost of debt
• T = Tax rate

Used as discount rate in DCF analysis.',
     ARRAY['valuation', 'DCF'], false),

    ('c0000004-0000-0000-0000-000000000004', 'd1111111-1111-1111-1111-111111111111',
     'What is Free Cash Flow (FCF)?',
     'FCF = EBIT(1-T) + D&A - CapEx - ΔNWC

Unlevered FCF = Cash available to all capital providers

Components:
• EBIT(1-T) = After-tax operating income
• D&A = Add back non-cash expense
• CapEx = Investment in fixed assets
• ΔNWC = Change in working capital',
     ARRAY['DCF', 'cash flow'], false),

    ('c0000005-0000-0000-0000-000000000005', 'd1111111-1111-1111-1111-111111111111',
     'What are the main capital structure ratios?',
     'Leverage Ratios:
• Debt/Equity = Total Debt / Total Equity
• Debt/EBITDA = Total Debt / EBITDA  
• Interest Coverage = EBIT / Interest Expense

Higher leverage = higher return potential but higher risk',
     ARRAY['capital structure', 'ratios'], false);

-- Accounting Cards
INSERT INTO public.cards (id, deck_id, front_text, back_text, tags, is_ai_generated) VALUES
    ('c0000006-0000-0000-0000-000000000006', 'd2222222-2222-2222-2222-222222222222',
     'What is the accounting equation?',
     'Assets = Liabilities + Shareholders'' Equity

This must always balance. Every transaction affects at least two accounts.',
     ARRAY['fundamentals', 'balance sheet'], false),

    ('c0000007-0000-0000-0000-000000000007', 'd2222222-2222-2222-2222-222222222222',
     'How does depreciation affect the three financial statements?',
     'Income Statement:
• Depreciation expense reduces operating income

Balance Sheet:
• Accumulated depreciation reduces PP&E (assets)
• Retained earnings decrease (through net income)

Cash Flow Statement:
• Added back in CFO (non-cash expense)
• Net effect on cash: Tax shield = D&A × Tax Rate',
     ARRAY['depreciation', 'three statements'], false),

    ('c0000008-0000-0000-0000-000000000008', 'd2222222-2222-2222-2222-222222222222',
     'What is the difference between cash and accrual accounting?',
     'Cash Basis:
• Revenue recognized when cash received
• Expenses recognized when cash paid

Accrual Basis (GAAP):
• Revenue recognized when earned
• Expenses matched to revenue period

Example: Sale on credit
• Cash: No revenue until payment
• Accrual: Revenue at sale, creates A/R',
     ARRAY['fundamentals', 'revenue recognition'], false),

    ('c0000009-0000-0000-0000-000000000009', 'd2222222-2222-2222-2222-222222222222',
     'What is Working Capital?',
     'Working Capital = Current Assets - Current Liabilities

Components:
• Accounts Receivable (+)
• Inventory (+)
• Accounts Payable (-)
• Accrued Expenses (-)

Increase in NWC = cash outflow
Decrease in NWC = cash inflow',
     ARRAY['working capital', 'balance sheet'], false);

-- Derivatives Cards
INSERT INTO public.cards (id, deck_id, front_text, back_text, tags, is_ai_generated) VALUES
    ('c0000010-0000-0000-0000-000000000010', 'd3333333-3333-3333-3333-333333333333',
     'What is the Black-Scholes formula used for?',
     'The Black-Scholes formula prices European-style options.

Inputs:
• S = Current stock price
• K = Strike price
• T = Time to expiration
• r = Risk-free rate
• σ = Volatility

C = S·N(d₁) - Ke^(-rT)·N(d₂)

Where d₁ and d₂ are functions of the inputs.',
     ARRAY['options', 'pricing'], false),

    ('c0000011-0000-0000-0000-000000000011', 'd3333333-3333-3333-3333-333333333333',
     'What is put-call parity?',
     'C + PV(K) = P + S

Or: C - P = S - Ke^(-rT)

Where:
• C = Call price
• P = Put price
• S = Stock price
• K = Strike price
• r = Risk-free rate
• T = Time to expiration

This arbitrage relationship must hold for European options.',
     ARRAY['options', 'arbitrage'], false),

    ('c0000012-0000-0000-0000-000000000012', 'd3333333-3333-3333-3333-333333333333',
     'What are the Greeks?',
     'Delta (Δ): Change in option price per $1 move in underlying
• Calls: 0 to 1, Puts: -1 to 0

Gamma (Γ): Rate of change of delta

Theta (Θ): Time decay (negative for long options)

Vega (ν): Sensitivity to volatility

Rho (ρ): Sensitivity to interest rates',
     ARRAY['options', 'greeks'], false),

    ('c0000013-0000-0000-0000-000000000013', 'd3333333-3333-3333-3333-333333333333',
     'What is the difference between futures and forwards?',
     'Futures:
• Exchange-traded
• Standardized contracts
• Daily settlement (marking to market)
• No counterparty risk (clearinghouse)

Forwards:
• OTC (over-the-counter)
• Customizable terms
• Settlement at expiration
• Counterparty credit risk',
     ARRAY['futures', 'forwards'], false);

-- Valuation Cards
INSERT INTO public.cards (id, deck_id, front_text, back_text, tags, is_ai_generated) VALUES
    ('c0000014-0000-0000-0000-000000000014', 'd4444444-4444-4444-4444-444444444444',
     'What is a DCF valuation?',
     'DCF = Discounted Cash Flow

Enterprise Value = Σ FCF/(1+WACC)^t + TV/(1+WACC)^n

Steps:
1. Project free cash flows (5-10 years)
2. Calculate terminal value
3. Discount to present value using WACC
4. Add non-operating assets
5. Subtract net debt for equity value',
     ARRAY['DCF', 'intrinsic value'], false),

    ('c0000015-0000-0000-0000-000000000015', 'd4444444-4444-4444-4444-444444444444',
     'What are the two terminal value methods?',
     'Gordon Growth Model (Perpetuity):
TV = FCF(1+g) / (WACC - g)

Exit Multiple:
TV = EBITDA × Exit Multiple

Tips:
• Growth rate should be ≤ GDP growth (2-3%)
• Exit multiple based on comparable companies
• Terminal value often 60-80% of total value',
     ARRAY['DCF', 'terminal value'], false),

    ('c0000016-0000-0000-0000-000000000016', 'd4444444-4444-4444-4444-444444444444',
     'What is EV/EBITDA and when is it used?',
     'EV/EBITDA = Enterprise Value / EBITDA

Benefits:
• Capital structure neutral
• Ignores non-cash depreciation
• Good for comparing companies with different D&A

Typical ranges:
• Mature industries: 6-8x
• Tech/Growth: 15-25x+
• Lower = potentially undervalued',
     ARRAY['multiples', 'comps'], false);

-- Probability Cards
INSERT INTO public.cards (id, deck_id, front_text, back_text, tags, is_ai_generated) VALUES
    ('c0000017-0000-0000-0000-000000000017', 'd5555555-5555-5555-5555-555555555555',
     'What is the Central Limit Theorem?',
     'The CLT states that the sum (or average) of a large number of independent random variables will be approximately normally distributed, regardless of the underlying distribution.

Requirements:
• Independent samples
• Identically distributed
• Finite variance
• n ≥ 30 (rule of thumb)

X̄ ~ N(μ, σ²/n)',
     ARRAY['probability', 'distributions'], false),

    ('c0000018-0000-0000-0000-000000000018', 'd5555555-5555-5555-5555-555555555555',
     'What is Bayes'' Theorem?',
     'P(A|B) = P(B|A) × P(A) / P(B)

Where:
• P(A|B) = Posterior probability
• P(B|A) = Likelihood
• P(A) = Prior probability
• P(B) = Marginal probability

Used in Bayesian inference and updating beliefs with new evidence.',
     ARRAY['probability', 'Bayesian'], false),

    ('c0000019-0000-0000-0000-000000000019', 'd5555555-5555-5555-5555-555555555555',
     'What is the difference between population and sample statistics?',
     'Population (parameters):
• μ = population mean
• σ² = population variance
• Describes entire group

Sample (statistics):
• x̄ = sample mean
• s² = sample variance
• Estimates population parameters

Standard Error = σ/√n (measures precision of sample mean)',
     ARRAY['statistics', 'inference'], false),

    ('c0000020-0000-0000-0000-000000000020', 'd5555555-5555-5555-5555-555555555555',
     'What is Value at Risk (VaR)?',
     'VaR = Maximum expected loss at a given confidence level over a time period

Example: 1-day 99% VaR of $1M means:
"We are 99% confident we won''t lose more than $1M in one day"

Calculation methods:
1. Historical simulation
2. Variance-covariance (parametric)
3. Monte Carlo simulation

Limitations: Doesn''t measure tail risk beyond VaR',
     ARRAY['risk', 'VaR'], false);
