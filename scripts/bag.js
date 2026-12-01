

const CONVENIENCE_FEES = 99;

let bagItemObjects = [];


window.onload = function () {
    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
    displayBagIcon();
};


// Get products from localStorage
function loadBagItemObjects() {

    let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];

    bagItemObjects = bagItems.map(itemId => {
        return items.find(item => item.id === itemId);
    }).filter(item => item !== undefined);

}


// Display bag products
function displayBagItems() {

    let containerElement = document.querySelector('.bag-items-container');

    let innerHTML = '';

    if (bagItemObjects.length === 0) {

        innerHTML = '<h2>Your Bag is Empty!</h2>';

    } else {

        bagItemObjects.forEach(item => {
            innerHTML += generateItemHTML(item);
        });

    }

    containerElement.innerHTML = innerHTML;

}


// Generate product HTML
function generateItemHTML(item) {

    return `
        <div class="bag-item-container">

            <div class="item-left-part">

                <img class="bag-item-img"
                     src="${item.item_image}"
                     alt="${item.item_name}">

            </div>

            <div class="item-right-part">

                <div class="company">
                    ${item.company_name}
                </div>

                <div class="item-name">
                    ${item.item_name}
                </div>

                <div class="price-container">

                    <span class="current-price">
                        Rs ${item.current_price}
                    </span>

                    <span class="original-price">
                        Rs ${item.original_price}
                    </span>

                    <span class="discount-percentage">
                        (${item.discount}% OFF)
                    </span>

                </div>

                <div class="return-period">
                    <span class="return-period-days">14 days</span>
                    return available
                </div>

                <div class="delivery-details">
                    Delivery by
                    <span class="delivery-details-days">
                        10 Dec 2026
                    </span>
                </div>

            </div>

            <div class="remove-from-cart"
                 onclick="removeFromBag('${item.id}')">
                X
            </div>

        </div>
    `;
}


// Calculate price summary
function displayBagSummary() {

    let totalItem = bagItemObjects.length;

    let totalMRP = 0;
    let totalDiscount = 0;

    bagItemObjects.forEach(item => {

        totalMRP += item.original_price;

        totalDiscount +=
            item.original_price - item.current_price;

    });

    let finalPayment = totalMRP - totalDiscount;

    if (totalItem > 0) {
        finalPayment += CONVENIENCE_FEES;
    }

    let bagSummaryElement = document.querySelector('.bag-summary');

    bagSummaryElement.innerHTML = `

        <div class="bag-details-container">

            <div class="price-header">
                PRICE DETAILS (${totalItem} Items)
            </div>

            <div class="price-item">
                <span class="price-item-tag">
                    Total MRP
                </span>

                <span class="price-item-value">
                    Rs ${totalMRP}
                </span>
            </div>

            <div class="price-item">

                <span class="price-item-tag">
                    Discount on MRP
                </span>

                <span class="price-item-value priceDetail-base-discount">
                    -Rs ${totalDiscount}
                </span>

            </div>

            <div class="price-item">

                <span class="price-item-tag">
                    Convenience Fee
                </span>

                <span class="price-item-value">
                    Rs ${totalItem > 0 ? CONVENIENCE_FEES : 0}
                </span>

            </div>

            <hr>

            <div class="price-footer">

                <span class="price-item-tag">
                    Total Amount
                </span>

                <span class="price-item-value">
                    Rs ${finalPayment}
                </span>

            </div>

        </div>

        <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
        </button>

    `;
}


// Remove product from bag
function removeFromBag(itemId) {

    let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];

    bagItems = bagItems.filter(id => id !== itemId);

    localStorage.setItem('bagItems', JSON.stringify(bagItems));

    loadBagItemObjects();

    displayBagItems();

    displayBagSummary();

    displayBagIcon();

}


// Update bag count
function displayBagIcon() {

    let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];

    let bagItemCountElement = document.querySelector('.bag-item-count');

    if (bagItemCountElement) {

        if (bagItems.length > 0) {

            bagItemCountElement.style.visibility = 'visible';
            bagItemCountElement.innerText = bagItems.length;

        } else {

            bagItemCountElement.style.visibility = 'hidden';

        }

    }

}