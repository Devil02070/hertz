import Portfolio from "./portfolio";
import SearchSection from "./search-section";
import TopTradersCards from "./top-traders-cards";


function CopyTrading() {
    return (
        <div className="space-y-10">
            <SearchSection />
            <TopTradersCards />
            <Portfolio />
        </div>
    );
}

export default CopyTrading;