import React from 'react';

const Store = () => {
    return (
        <>
           <h1>This is store Page</h1>
            <nav>
                <Link to="buynow">BUY NOW</Link>
            </nav>
            <Routes>
                <Route path="buynow" element={<BuyNow />} />
            </Routes>
        </>
    );
};

export default Store;