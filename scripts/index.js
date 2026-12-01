


let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];

window.onload = function () {
    displayItemsOnHomepage();
    displayBagIcon();
};


function addToBag(itemId) {
    bagItems.push(itemId);

    localStorage.setItem('bagItems', JSON.stringify(bagItems));

    displayBagIcon(bagItems.length);
}


function displayBagIcon() {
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


function displayItemsOnHomepage() {

    let itemsContainerElement = document.querySelector('.items-container');

    if (!itemsContainerElement) {
        return;
    }

    let innerHTML = '';

    items.forEach(item => {

        innerHTML += `
            <div class="item-container">

                <img class="item-image"
                     src="${item.item_image}"
                     alt="${item.item_name}">

                <div class="rating">
                    ${item.rating.star} ⭐ |
                    ${item.rating.noOfReviews.toLocaleString()}
                </div>

                <div class="company-name">
                    ${item.company_name}
                </div>

                <div class="item-name">
                    ${item.item_name}
                </div>

                <div class="price">

                    <span class="current-price">
                        Rs ${item.current_price}
                    </span>

                    <span class="original-price">
                        Rs ${item.original_price}
                    </span>

                    <span class="discount">
                        (${item.discount}% OFF)
                    </span>

                </div>

                <button class="btn-add-bag"
                    onclick="addToBag('${item.id}')">
                    Add to Bag
                </button>

            </div>
        `;
    });

    itemsContainerElement.innerHTML = innerHTML;
}
