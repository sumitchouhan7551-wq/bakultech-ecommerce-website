const items = [
    {
        id: '001',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtMid4U0jAkGZhxyL9xibpZV5nfe88wVzUIcP-GpDvvQ&s=10',
        rating: { star: 4.5, noOfReviews: 1400 },
        company_name: 'Peter England',
        item_name: 'Pants',
        current_price: 606,
        original_price: 1045,
        discount: 42
    },


    {
        id: '002',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV26Fdkpgd9k6_HW8hJnZdfXtpuvoHYNbWuFoqrH_fXw&s',
        rating: { star: 4.2, noOfReviews: 1200 },
        company_name: 'Roadster',
        item_name: 'Casual Shirt',
        current_price: 799,
        original_price: 1299,
        discount: 38
    },
    {
        id: '003',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTac4qA1kIEOXhUuCJ43vR3eEiaPo1oLfzwha4gGUpm5g&s=10',
        rating: { star: 4.3, noOfReviews: 900 },
        company_name: 'HIGHLANDER',
        item_name: 'Men T-Shirt',
        current_price: 499,
        original_price: 999,
        discount: 50
    },
    {
        id: '004',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVoZPzIeULQtQsW13phPbptY7Bp9ZGY4YA6UIAMsFEVg&s=10',
        rating: { star: 4.1, noOfReviews: 800 },
        company_name: 'HRX',
        item_name: 'Sports Shoes',
        current_price: 1199,
        original_price: 1999,
        discount: 40
    },
    {
        id: '005',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBoLFESkYxNuvoo2pFtMMmOyk7uS2cR7MQ5WQVO2M0ag&s=10',
        rating: { star: 4.5, noOfReviews: 1500 },
        company_name: 'Nike',
        item_name: 'Running Shoes',
        current_price: 2499,
        original_price: 3999,
        discount: 38
    },
    {
        id: '006',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSykaPoGWRXxYHKc0K3kVREOMPNyYM9ttitua6pByheOw&s=10',
        rating: { star: 4.0, noOfReviews: 600 },
        company_name: 'Puma',
        item_name: 'Casual Shoes',
        current_price: 1799,
        original_price: 2999,
        discount: 40
    },
    {
        id: '007',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuA46l2O3W0hhhtHa5AgPtkqog_YO7OKD8cGra_izJIA&s=10',
        rating: { star: 4.4, noOfReviews: 1100 },
        company_name: 'Levis',
        item_name: 'Jeans',
        current_price: 1399,
        original_price: 2499,
        discount: 44
    },
    {
        id: '008',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH4rqfKjF8Lc2-U5LEBtmVsaOVk_CHAyAtZ0Mgl6LJ9Q&s=10',
        rating: { star: 4.2, noOfReviews: 700 },
        company_name: 'Allen Solly',
        item_name: 'Formal Shirt',
        current_price: 899,
        original_price: 1499,
        discount: 40
    },
    {
        id: '009',
        item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
        rating: { star: 4.6, noOfReviews: 2000 },
        company_name: 'Adidas',
        item_name: 'Sports T-Shirt',
        current_price: 999,
        original_price: 1799,
        discount: 44
    },
    {
        id: '010',
        item_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0sz7v4HB4cN_UdgviUhr3JKodSCo1drO9shiMQz3WDw&s',
        rating: { star: 4.3, noOfReviews: 950 },
        company_name: 'Jack & Jones',
        item_name: 'Men Jacket',
        current_price: 1999,
        original_price: 3499,
        discount: 43
    }
    {
    id: '011',
    item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
    rating: { star: 4.5, noOfReviews: 1150 },
    company_name: 'Titan',
    item_name: 'Minimals Analog Watch',
    current_price: 3995,
    original_price: 4495,
    discount: 11,
  },
  {
    id: '012',
    item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
    rating: { star: 4.4, noOfReviews: 890 },
    company_name: 'Nike',
    item_name: 'Utility Elite Backpack',
    current_price: 3496,
    original_price: 4995,
    discount: 30,
  },
  {
    id: '013',
    item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
    rating: { star: 4.3, noOfReviews: 640 },
    company_name: 'Fastrack',
    item_name: 'Wayfarer Sunglasses',
    current_price: 713,
    original_price: 950,
    discount: 25,
  },
  {
    id: '014',
    item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
    rating: { star: 4.5, noOfReviews: 1020 },
    company_name: 'H&M',
    item_name: 'Zip-Through Hoodie',
    current_price: 1499,
    original_price: 1999,
    discount: 25,
  },
  {
    id: '015',
    item_image: 'https://assets.myntassets.com/assets/images/21496796/2023/12/20/220dab93-b792-4d23-89e0-282b7f5c3ebe1703053782353-ADIDAS-AEROREADY-Regular-Fit-Sports-T-shirt-2571703053781979-1.jpg',
    rating: { star: 4.2, noOfReviews: 780 },
    company_name: 'Puma',
    item_name: 'Core Bi-Fold Wallet',
    current_price: 649,
    original_price: 974,
    discount: 33,
  },
    
];
