/* FinStart finance and economics dictionary. Educational definitions; not financial advice. */
const FINSTART_GLOSSARY = [
["Accrual accounting","Accounting","Records revenue when earned and expenses when incurred, rather than only when cash changes hands.","A sale made on credit can create revenue and a receivable before the customer pays."],
["Accounts payable","Accounting","Amounts a business owes suppliers for goods or services already received.","A retailer receives inventory today and pays the supplier in 30 days."],
["Accounts receivable","Accounting","Amounts customers owe a business for goods or services already delivered.","A company records a €5,000 invoice as a receivable until the customer pays."],
["Amortisation","Accounting","The systematic allocation of an intangible asset's cost over its useful life; it can also describe scheduled loan repayment.","A purchased software licence may be amortised over its expected useful life."],
["Asset","Accounting","A resource controlled by an entity that is expected to provide future economic benefits.","Cash, inventory, equipment and receivables are common assets."],
["Balance sheet","Accounting","A financial statement showing assets, liabilities and equity at a particular date.","Assets equal liabilities plus equity under the accounting equation."],
["Book value","Accounting","The accounting value of an asset or company after recognised liabilities and adjustments; definitions vary by context.","Book value of equity is total assets minus total liabilities."],
["Capital expenditure (CapEx)","Accounting","Spending to acquire, improve or maintain long-lived assets.","A factory purchasing new production machinery records capital expenditure."],
["Cash flow statement","Accounting","A statement grouping cash movements into operating, investing and financing activities.","It helps explain why accounting profit differs from the change in cash."],
["Depreciation","Accounting","The systematic allocation of a tangible asset's depreciable cost over its useful life.","A delivery van's cost is allocated over the years it is expected to be used."],
["EBIT","Accounting","Earnings before interest and taxes; a measure of operating profit before financing costs and income taxes.","EBIT of €20m divided by interest expense of €4m gives interest coverage of 5 times."],
["EBITDA","Accounting","Earnings before interest, taxes, depreciation and amortisation; a frequently used operating performance proxy, not cash flow.","A business can report positive EBITDA while using cash on inventory and capital expenditure."],
["Equity (accounting)","Accounting","The residual interest in assets after deducting liabilities.","If assets are €500m and liabilities €320m, accounting equity is €180m."],
["Free cash flow (FCF)","Accounting","Cash generated after specified operating cash flows and capital expenditure; definitions must be stated.","A simplified measure is operating cash flow minus capital expenditure."],
["Goodwill","Accounting","An intangible asset recognised in an acquisition when consideration exceeds the fair value of identifiable net assets acquired, subject to accounting rules.","An acquisition may create goodwill because the buyer expects synergies or other benefits."],
["Income statement","Accounting","A financial statement reporting revenue, expenses and profit or loss over a period.","It shows how revenue is converted into net income."],
["Intangible asset","Accounting","A non-physical identifiable resource such as a patent, licence or software right.","A patent can provide legal protection for an invention."],
["Liability","Accounting","A present obligation expected to require the transfer of economic resources.","A bank loan and a supplier invoice are liabilities."],
["Net income","Accounting","Profit after expenses, financing costs and taxes under the applicable accounting framework.","Net income is not necessarily equal to cash generated during the period."],
["Working capital","Accounting","Short-term operating resources and obligations; net working capital is commonly current assets minus current liabilities.","A rise in receivables can absorb cash even when sales increase."],
["Annual percentage rate (APR)","Personal finance","A standardised annualised measure of borrowing cost, with precise inclusions depending on local rules.","Compare APRs for similar loan products, while checking fees and repayment terms."],
["Compound interest","Personal finance","Interest earned on both the original amount and previously accumulated interest.","€100 growing by 5% becomes €105, then earns interest on €105 in the next period."],
["Credit score","Personal finance","A numerical assessment of credit risk based on a provider's model and available credit information.","Lenders may use credit history and affordability checks when assessing an application."],
["Emergency fund","Personal finance","Accessible savings intended to help cover unexpected expenses or income interruptions.","A household may hold cash for urgent repairs or temporary loss of income."],
["Inflation","Personal finance","A sustained increase in the general price level, reducing the purchasing power of money when income does not keep pace.","At 3% inflation, a basket costing €100 would cost about €103 after one year."],
["Liquidity","Personal finance","How readily an asset can be converted into cash without a substantial loss in value.","Money in a current account is generally more liquid than a property."],
["Nominal return","Personal finance","The stated money return before adjusting for inflation.","A savings balance rising by 4% has a 4% nominal return."],
["Real return","Personal finance","The return after adjusting for changes in the general price level.","Exact real return is (1 + nominal return)/(1 + inflation) − 1."],
["Risk tolerance","Personal finance","An individual's willingness and ability to accept uncertainty or potential losses; these are related but distinct.","A long time horizon does not automatically mean someone can afford large short-term losses."],
["Time value of money","Personal finance","The principle that money available now can be invested or used, so future cash flows are valued by discounting.","At a positive discount rate, €100 received in three years has a present value below €100."],
["Asset allocation","Investing","The division of a portfolio among broad asset classes such as equities, bonds and cash.","A portfolio's allocation affects its expected risk and return."],
["Benchmark","Investing","A reference index or standard used to assess an investment's performance or characteristics.","A global equity fund may compare its return with a stated global equity index."],
["Capital gain","Investing","The increase in an asset's value between purchase and sale, before considering relevant costs and taxes.","Buying at €40 and selling at €55 creates a €15 capital gain per unit."],
["Diversification","Investing","Spreading exposures across assets, issuers, sectors or regions to reduce reliance on any one source of risk.","Holding companies from different sectors may reduce company-specific concentration."],
["Dividend","Investing","A distribution of a company's profits or reserves to shareholders, subject to the company's decision and legal rules.","A company may declare a cash dividend of €0.50 per share."],
["Dividend yield","Investing","Annual dividend per share divided by the current share price, usually expressed as a percentage.","A €2 annual dividend on a €50 share price is a 4% indicated yield."],
["Exchange-traded fund (ETF)","Investing","An investment fund whose shares trade on an exchange; it may track an index or follow an active strategy.","An ETF can provide exposure to a broad market through one listed fund share."],
["Expense ratio","Investing","A fund's ongoing operating expenses expressed as a proportion of assets, according to the provider's stated methodology.","A 0.20% annual expense ratio is about €20 per €10,000 invested, before other effects."],
["Index","Investing","A rules-based measure of the performance of a defined group of securities or other assets.","A broad market index applies rules for selecting and weighting its constituents."],
["Market capitalisation","Investing","The market value of a company's listed equity, commonly share price multiplied by shares outstanding.","A company with 100m shares at €20 has a €2bn market capitalisation."],
["Mutual fund","Investing","A pooled investment vehicle in which investors own units or shares and the fund invests according to its mandate.","A fund may pool investor money to hold a diversified portfolio."],
["Passive investing","Investing","An approach that seeks to track a specified market or rules-based strategy rather than select securities primarily through active forecasts.","An index-tracking fund is a common passive structure."],
["Portfolio","Investing","A collection of financial assets and related exposures held by an investor or institution.","A portfolio may contain shares, bonds, cash and fund units."],
["Rebalancing","Investing","Adjusting portfolio weights back toward a chosen target or policy after market movements or at scheduled intervals.","If equities rise and exceed a target weight, a portfolio review may restore the intended mix."],
["Tracking difference","Investing","The return of a fund minus the return of its benchmark over the same stated period.","A fund returning 7.4% against a benchmark's 7.8% has a −0.4 percentage-point difference."],
["Tracking error","Investing","The variability of a fund's periodic active returns relative to its benchmark, commonly measured by their standard deviation.","A fund can have a small average tracking difference but variable monthly relative returns."],
["Volatility","Investing","A statistical measure of the dispersion of returns, often represented by standard deviation.","Annualised volatility of 15% describes historical or modelled variability, not a maximum loss."],
["Bond","Fixed income","A debt security under which an issuer borrows from investors and promises payments under stated terms.","A government may issue a ten-year bond with annual coupons."],
["Coupon","Fixed income","The stated periodic interest payment on a bond, usually calculated from face value and the coupon rate.","A €1,000 bond with a 4% annual coupon pays €40 per year if paid annually."],
["Credit rating","Fixed income","An agency's opinion about the creditworthiness of an issuer or debt instrument, not a guarantee of repayment.","A rating downgrade can be associated with a higher required credit spread."],
["Credit spread","Fixed income","The yield difference between a credit-risky instrument and a selected benchmark of comparable maturity or duration.","A corporate bond may yield 1.5 percentage points more than a government benchmark."],
["Duration","Fixed income","A measure of a bond's cash-flow timing and, in modified form, approximate sensitivity to yield changes.","Modified duration of 5 suggests roughly a 5% price fall for a 1 percentage-point yield rise, before convexity."],
["Face value (par value)","Fixed income","The principal amount a bond promises to repay at maturity, subject to issuer performance and contract terms.","A bond may have a face value of €1,000."],
["Yield to maturity (YTM)","Fixed income","The discount rate equating a bond's price with the present value of promised cash flows under stated assumptions.","YTM incorporates coupons and the difference between price and redemption value, but is not a guaranteed realised return."],
["Call option","Derivatives","A contract giving its holder the right, but not the obligation, to buy an underlying asset at a specified strike under the contract terms.","A call with a €50 strike has €10 intrinsic value when the underlying is €60 at expiry."],
["Derivative","Derivatives","A financial contract whose value is linked to an underlying asset, rate, index or event.","Futures, options and swaps are common derivative types."],
["Implied volatility","Derivatives","A volatility input inferred from an option's market price using a pricing model.","A rise in implied volatility can raise the theoretical value of many options, all else equal."],
["Put option","Derivatives","A contract giving its holder the right, but not the obligation, to sell an underlying asset at a specified strike.","A put with a €100 strike has €20 intrinsic value when the underlying is €80 at expiry."],
["Strike price","Derivatives","The price at which an option holder may buy or sell the underlying under the contract.","A call with a €40 strike gives the right to buy at €40."],
["Capital structure","Corporate finance","The mix of debt, equity and other financing used by a company.","A firm funded by 70% equity and 30% debt has that stated capital structure by the chosen valuation measure."],
["Cost of capital","Corporate finance","The return required by providers of capital, reflecting the risk and financing of an investment.","A project is often assessed by comparing expected returns with an appropriate risk-adjusted cost of capital."],
["Cost of equity","Corporate finance","The return shareholders require for bearing the risk of owning the company's residual claim.","CAPM is one model-based approach to estimating cost of equity."],
["Cost of debt","Corporate finance","The rate a company must pay to borrow, reflecting benchmark rates, credit risk, maturity and other terms.","A company with weaker credit quality may face a higher borrowing spread."],
["Enterprise value (EV)","Corporate finance","A measure of the value of operating assets to all capital providers, commonly equity value plus debt and other claims minus cash, with adjustments as appropriate.","EV is often compared with EBITDA, but definitions must be consistent."],
["Leverage","Corporate finance","The use of debt or other fixed financial obligations to fund assets or amplify exposure.","Debt can amplify gains to equity in favourable conditions and losses in adverse conditions."],
["Net present value (NPV)","Corporate finance","The present value of expected project cash flows minus the initial investment and other relevant outflows.","A positive NPV suggests value creation under the model's assumptions."],
["Weighted average cost of capital (WACC)","Corporate finance","A weighted estimate of the required returns on a company's debt and equity financing, often used as a discount rate when appropriate.","WACC = E/V×Re + D/V×Rd×(1−T) in a simplified model."],
["Business cycle","Economics","Fluctuations in economy-wide activity, often described through expansions and contractions.","Employment and output may rise during an expansion and weaken during a downturn."],
["Consumer price index (CPI)","Economics","A statistical measure tracking changes in prices paid by households for a representative basket of goods and services.","Annual CPI inflation compares the index level with the same period a year earlier."],
["Demand","Economics","The relationship between prices and quantities consumers are willing and able to purchase, holding other factors constant.","A fall in price can increase quantity demanded along a conventional demand curve."],
["Elasticity","Economics","A measure of how responsive one variable is to a change in another, often expressed as a percentage response.","Price elasticity of demand is percentage change in quantity divided by percentage change in price."],
["Externality","Economics","A cost or benefit of an activity that affects third parties and is not fully reflected in the market price.","Pollution can impose health costs on people who are not part of the transaction."],
["Fiscal policy","Economics","Government decisions about taxation, spending and borrowing that influence economic activity and public finances.","A temporary increase in public investment is an example of expansionary fiscal policy."],
["Gross domestic product (GDP)","Economics","The value of final goods and services produced within a country's borders during a period.","Real GDP adjusts nominal output for changes in prices."],
["Marginal cost","Economics","The additional cost of producing one more unit of output.","If total cost rises from €1,000 to €1,060 when output increases by one unit, marginal cost is €60."],
["Marginal utility","Economics","The additional satisfaction or benefit from consuming one more unit of a good or service.","The extra benefit from a first glass of water when thirsty may exceed that from a fifth."],
["Monetary policy","Economics","Central-bank actions and communication that influence interest rates, money and financial conditions.","Changing a policy rate is one monetary-policy instrument."],
["Opportunity cost","Economics","The value of the next-best alternative forgone when a choice is made.","Using savings for a purchase means giving up the return or other use those savings could have provided."],
["Price elasticity of demand","Economics","Percentage change in quantity demanded divided by percentage change in price, with other factors held constant.","An elasticity of −0.4 means a 1% price rise is associated with about a 0.4% quantity fall in the model."],
["Producer surplus","Economics","The difference between the price producers receive and the minimum price they would accept, summed across units.","A firm receiving €12 for a unit it would have supplied for €9 earns €3 producer surplus on that unit."],
["Real GDP","Economics","GDP adjusted for price changes to measure changes in the volume of production.","Real GDP can rise even if nominal GDP growth is partly driven by inflation."],
["Substitution effect","Economics","The change in consumption caused by a relative price change, holding utility or purchasing power conceptually constant.","If tea becomes cheaper relative to coffee, a consumer may substitute toward tea."],
["Supply","Economics","The relationship between prices and quantities producers are willing and able to sell, holding other factors constant.","Higher expected selling prices can encourage firms to supply more, other things equal."],
["Unemployment rate","Economics","The share of the labour force that is unemployed and actively seeking work under the statistical definition.","It excludes people outside the labour force from both numerator and denominator."],
["Yield curve","Economics","A graph of yields against maturities for bonds with comparable characteristics.","An inverted segment occurs when shorter-maturity yields exceed longer-maturity yields."],
["Arbitrage","Markets","A strategy seeking to exploit price differences for equivalent or closely related exposures, subject to execution, funding and other risks.","Theoretical covered interest parity describes a no-arbitrage relationship between spot, forward and interest rates."],
["Bid–ask spread","Markets","The difference between the price buyers are willing to pay and the price sellers are willing to accept.","A wider spread increases the cost of immediately buying and selling."],
["Bull market","Markets","A market environment characterised by sustained rising prices or broadly positive sentiment; definitions vary.","An equity index rising over an extended period may be described as a bull market."],
["Bear market","Markets","A market environment characterised by sustained falling prices or broadly negative sentiment; thresholds vary by convention.","A prolonged decline in a broad equity index may be called a bear market."],
["Market liquidity","Markets","The ability to trade an asset promptly in meaningful size without causing a large price change.","A highly traded government bond may be more liquid than a small private-company share."],
["Market order","Markets","An instruction to trade immediately at the best available prices, without guaranteeing the final execution price.","A market buy order may execute across several ask prices if available volume is limited."],
["Limit order","Markets","An instruction to buy or sell only at a specified price or better, without guaranteeing execution.","A limit buy at €20 will not execute above €20."],
["Short selling","Markets","Selling borrowed securities with the intention of buying them back later, creating exposure to a price decline and additional risks.","If a borrowed share is sold at €30 and later repurchased at €24, the gross price difference is €6 before costs."],
["Beta","Quantitative methods","A model-based measure of an asset's sensitivity to movements in a benchmark market return.","A beta of 1.2 indicates estimated sensitivity greater than the benchmark's under the fitted model."],
["Correlation","Quantitative methods","A standardised measure of the direction and strength of a linear relationship, ranging from −1 to +1.","Correlation of 0.8 indicates a strong positive linear association, not proof of causation."],
["Covariance","Quantitative methods","A measure of how two variables move together, expressed in the product of their units.","Covariance of asset returns is used with weights to calculate portfolio variance."],
["Confidence interval","Quantitative methods","A range produced by a statistical procedure that, under its assumptions, has a stated long-run coverage rate.","A 95% confidence procedure covers the true parameter in 95% of repeated samples under its assumptions."],
["Herfindahl–Hirschman Index (HHI)","Quantitative methods","A concentration measure calculated as the sum of squared market shares or portfolio weights.","Weights of 40%, 30%, 20% and 10% give HHI 3,000 when percentage weights are squared."],
["Ordinary least squares (OLS)","Quantitative methods","A method estimating regression coefficients by minimising the sum of squared residuals.","Simple OLS slope equals sample covariance of X and Y divided by sample variance of X."],
["P-value","Quantitative methods","The probability, under a specified null hypothesis and statistical model, of obtaining a test statistic at least as extreme as the observed one.","A p-value of 0.03 is not a 97% probability that the alternative hypothesis is true."],
["Regression","Quantitative methods","A statistical method modelling the relationship between an outcome variable and one or more explanatory variables.","A regression may estimate how spending varies with income while controlling for other measured factors."],
["Standard deviation","Quantitative methods","A measure of dispersion around a mean; for returns it is commonly used as a measure of volatility.","A higher return standard deviation indicates greater observed dispersion, not a guaranteed larger loss."],
["Systematic risk","Quantitative methods","Risk linked to broad market or economy-wide factors that cannot be eliminated merely by holding more securities.","A widespread rise in interest rates can affect many assets at once."]
];
const GLOSSARY_CATEGORIES = ["All categories", ...new Set(FINSTART_GLOSSARY.map(x=>x[1]))];
function initFinStartDictionary(){
 const root=document.getElementById("glossary-results");
 const search=document.getElementById("glossary-search");
 const category=document.getElementById("glossary-category");
 const count=document.getElementById("glossary-count");
 const empty=document.getElementById("glossary-empty");
 const clear=document.getElementById("glossary-clear");
 if(!root||!search||!category||!count)return;
 category.innerHTML=GLOSSARY_CATEGORIES.map(x=>'<option value="'+x+'">'+x+'</option>').join("");
 function render(){
  const q=search.value.trim().toLocaleLowerCase();
  const cat=category.value;
  const matches=FINSTART_GLOSSARY.filter(x=>(cat==="All categories"||x[1]===cat)&&(!q||x.join(" ").toLocaleLowerCase().includes(q))).sort((a,b)=>a[0].localeCompare(b[0]));
  count.textContent=matches.length+" of "+FINSTART_GLOSSARY.length+" terms";
  root.replaceChildren();
  matches.forEach(x=>{
   const card=document.createElement("article");card.className="glossary-card";
   const top=document.createElement("div");top.className="glossary-card-top";
   const h=document.createElement("h3");h.textContent=x[0];
   const badge=document.createElement("span");badge.className="glossary-category";badge.textContent=x[1];
   top.append(h,badge);
   const p=document.createElement("p");p.textContent=x[2];
   const example=document.createElement("p");example.className="glossary-example";
   const label=document.createElement("strong");label.textContent="Example: ";
   example.append(label,document.createTextNode(x[3]));
   card.append(top,p,example);root.append(card);
  });
  if(empty)empty.hidden=matches.length!==0;
 }
 search.addEventListener("input",render);
 category.addEventListener("change",render);
 if(clear)clear.addEventListener("click",()=>{search.value="";category.value="All categories";render();search.focus();});
 render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initFinStartDictionary,{once:true});
else initFinStartDictionary();
