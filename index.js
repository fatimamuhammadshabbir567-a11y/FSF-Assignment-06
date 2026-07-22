const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
    }else{
        menuBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    }
});

const products = [
  {id: 1,
    image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
    name: "Essence Mascara Lash Princess",
    description: "Volumizing and lengthening mascara with a long-lasting cruelty-free formula.",
    rating: 2.56,
    price: "PKR 2797"
  },
  {
    id: 2,
    image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    name: "Eyeshadow Palette with Mirror",
    description: "Versatile eyeshadow shades with a built-in mirror for easy makeup application.",
    rating: 2.86,
    price: "PKR 5597"
  },
  {
    id: 3,
    image: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    name: "Powder Canister",
    description: "Lightweight setting powder that controls shine and gives a matte finish.",
    rating: 4.64,
    price: "PKR 4197"
  },{
  id: 4,
  image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
  name: "Red Lipstick",
  description: "Classic creamy lipstick with vibrant and long-lasting color.",
  rating: 4.36,
  price: "PKR 3637"
},
{
  id: 5,
  image: "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
  name: "Red Nail Polish",
  description: "Quick-drying nail polish with a glossy salon-quality finish.",
  rating: 4.32,
  price: "PKR 2517"
},
{
  id: 6,
  image: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
  name: "Calvin Klein CK One",
  description: "Fresh and clean unisex fragrance suitable for everyday wear.",
  rating: 4.37,
  price: "PKR 13997"
},
{
  id: 7,
  image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
  name: "Chanel Coco Noir Eau De",
  description: "Elegant fragrance with grapefruit, rose and sandalwood notes.",
  rating: 4.26,
  price: "PKR 36397"
},
{
  id: 8,
  image: "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
  name: "Dior J'adore",
  description: "Luxury floral fragrance with rose, jasmine and ylang-ylang notes.",
  rating: 3.8,
  price: "PKR 25197"
},
{
  id: 9,
  image: "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
  name: "Dolce Shine Eau De",
  description: "Fruity fragrance with mango, jasmine and blonde woods notes.",
  rating: 3.96,
  price: "PKR 19597"
},
{
  id: 10,
  image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
  name: "Gucci Bloom Eau De",
  description: "Modern floral fragrance with tuberose and jasmine notes.",
  rating: 2.74,
  price: "PKR 22397"
},{
  id: 11,
  image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
  name: "Annibale Colombo Bed",
  description: "Luxury bed frame crafted with high-quality materials.",
  rating: 4.77,
  price: "PKR 531997"
},
{
  id: 12,
  image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
  name: "Annibale Colombo Sofa",
  description: "Premium comfortable sofa with elegant design.",
  rating: 3.92,
  price: "PKR 699997"
},
{
  id: 13,
  image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
  name: "Bedside Table African Cherry",
  description: "Stylish bedside table with convenient storage space.",
  rating: 2.87,
  price: "PKR 83997"
},
{
  id: 14,
  image: "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
  name: "Knoll Saarinen Executive Conference Chair",
  description: "Modern ergonomic chair with timeless office design.",
  rating: 4.88,
  price: "PKR 139997"
},
{
  id: 15,
  image: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
  name: "Wooden Bathroom Sink With Mirror",
  description: "Unique wooden bathroom sink with matching mirror.",
  rating: 3.59,
  price: "PKR 223997"
},
{
  id: 16,
  image: "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp",
  name: "Apple",
  description: "Fresh and crispy apples perfect for snacks.",
  rating: 4.19,
  price: "PKR 557"
},
{
  id: 17,
  image: "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp",
  name: "Beef Steak",
  description: "High-quality beef steak for grilling and cooking.",
  rating: 4.47,
  price: "PKR 3637"
},
{
  id: 18,
  image: "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp",
  name: "Cat Food",
  description: "Nutritious food specially made for cats.",
  rating: 3.13,
  price: "PKR 2517"
},
{
  id: 19,
  image: "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp",
  name: "Chicken Meat",
  description: "Fresh tender chicken meat for cooking.",
  rating: 3.19,
  price: "PKR 2797"
},
{
  id: 20,
  image: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp",
  name: "Cooking Oil",
  description: "Multipurpose cooking oil for frying and cooking.",
  rating: 4.8,
  price: "PKR 1397"
},{
  id: 21,
  image: "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp",
  name: "Cucumber",
  description: "Fresh cucumber perfect for salads and snacks.",
  rating: 4.07,
  price: "PKR 417"
},
{
  id: 22,
  image: "https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp",
  name: "Dog Food",
  description: "Nutrient-rich food specially designed for dogs.",
  rating: 4.55,
  price: "PKR 3077"
},
{
  id: 23,
  image: "https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp",
  name: "Eggs",
  description: "Fresh eggs suitable for cooking and baking.",
  rating: 2.53,
  price: "PKR 837"
},
{
  id: 24,
  image: "https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp",
  name: "Fish Steak",
  description: "Quality fish steak suitable for grilling, baking and cooking.",
  rating: 3.78,
  price: "PKR 4197"
},
{
  id: 25,
  image: "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp",
  name: "Green Bell Pepper",
  description: "Fresh green pepper adding color and flavor to dishes.",
  rating: 3.25,
  price: "PKR 361"
},
{
  id: 26,
  image: "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp",
  name: "Green Chili Pepper",
  description: "Spicy green chili for adding heat to recipes.",
  rating: 3.66,
  price: "PKR 277"
},
{
  id: 27,
  image: "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp",
  name: "Honey Jar",
  description: "Pure natural honey for beverages and food.",
  rating: 3.97,
  price: "PKR 1957"
},
{
  id: 28,
  image: "https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp",
  name: "Ice Cream",
  description: "Creamy and delicious ice cream available in different flavors.",
  rating: 3.39,
  price: "PKR 1537"
},
{
  id: 29,
  image: "https://cdn.dummyjson.com/product-images/groceries/juice/1.webp",
  name: "Juice",
  description: "Refreshing fruit juice packed with vitamins.",
  rating: 3.94,
  price: "PKR 1117"
},
{
  id: 30,
  image: "https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp",
  name: "Kiwi",
  description: "Nutrient-rich kiwi fruit with tropical taste.",
  rating: 4.93,
  price: "PKR 697"
},{
  id: 31,
  image: "https://cdn.dummyjson.com/product-images/groceries/milk/1.webp",
  name: "Milk",
  description: "Fresh and nutritious milk suitable for drinking, tea and cooking.",
  rating: 4.42,
  price: "PKR 497"
},
{
  id: 32,
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmC1NAiK7WVMKsOWnu9-47GYzJlN-Hrn8T29rCgsdDQA&s=10",
  name: "Orange",
  description: "Juicy and sweet oranges rich in vitamin C for a healthy diet.",
  rating: 4.58,
  price: "PKR 637"
}
]

let html = "";

let cards = document.getElementById("products-cards");

for (let i = 0; i < products.length; i++) {

    html += `
    
    <div class="card">

        <div class="wishlist">
            <i class="fa-regular fa-heart"></i>
        </div>

        <div class="product-image">
            <img src="${products[i].image}" alt="${products[i].name}">
        </div>

        <div class="product-info">

            <h3>${products[i].name}</h3>

            <span class="price">${products[i].price}</span>

            <div class="rating">
                ⭐ ${products[i].rating}
            </div>

            <p>
                ${products[i].description.slice(0, 56)}...
            </p>

            <button>Add to Cart</button>

        </div>

    </div>

    `;
}

cards.innerHTML = html;