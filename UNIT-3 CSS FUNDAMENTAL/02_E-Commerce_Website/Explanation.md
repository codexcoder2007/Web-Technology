# UNIBIC – Food & Grocery E-commerce Website

## 1. Introduction

UNIBIC is a simple front-end Food and Grocery E-commerce Website developed using HTML5 and CSS3. The main purpose of this project is to create an online platform where users can explore different categories of food and grocery products.

The website includes various product categories such as:

- Biscuits and Cookies
- Fresh Fruits
- Fresh Vegetables
- Chocolates and Sweets
- Drinks and Beverages

The website provides an attractive homepage, navigation bar, promotional section, product cards and footer.

This project is developed as a beginner-level Web Technology project for a first-year B.Tech CSE (AI & ML) student.

## 2. Objectives of the Project

The main objectives of this project are:

1. To understand the basic structure of an HTML document.
2. To learn how HTML and CSS work together.
3. To understand the use of CSS selectors and properties.
4. To implement CSS Box Model concepts.
5. To learn Flexbox and CSS Grid for designing layouts.
6. To understand hover effects and transitions.
7. To create a responsive website using media queries.
8. To develop a basic understanding of front-end web development.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the structure of the website |
| CSS3 | Designing and styling the website |
| VS Code | Writing and editing the code |
| Web Browser | Running and testing the website |
| GitHub | Storing and displaying the project |

### HTML5

HTML stands for HyperText Markup Language. It is used to create the basic structure of a web page.

In this project, HTML is used to create headings, paragraphs, navigation links, product sections, images, buttons and footer content.

### CSS3

CSS stands for Cascading Style Sheets. It is used to control the appearance and layout of a web page.

In this project, CSS is used to add colours, backgrounds, spacing, borders, shadows, hover effects and responsive layouts.

## 4. Project Folder Structure

The project contains three main files:

```text
UNIBIC/
│
├── index.html
├── style.css
└── .gitignore
```

**index.html:** Contains the complete HTML structure and website content.

**style.css:** Contains all the CSS rules used to design and format the website.

**.gitignore:** Specifies unnecessary temporary and system files that should not be uploaded to GitHub.

## 5. Detailed Explanation of HTML Code

### 5.1 Document Declaration

```html
<!DOCTYPE html>
<html lang="en">
```

- `<!DOCTYPE html>` declares that the document uses HTML5.
- `<html>` is the root element of the HTML document.
- `lang="en"` specifies that the main language of the webpage is English.

### 5.2 Head Section

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>UNIBIC - Food & Grocery Store</title>

    <link rel="stylesheet" href="style.css">
</head>
```

The `<head>` element contains information about the webpage.

**Explanation of elements:**

- `<meta charset="UTF-8">` supports different characters and symbols.
- `<meta name="viewport">` helps the website adjust to different screen sizes.
- `<title>` sets the title displayed on the browser tab.
- `<link rel="stylesheet">` connects the external CSS file with the HTML document.

The `href="style.css"` attribute specifies the name of the CSS file.

### 5.3 Header Section

```html
<header class="header">
```

The `<header>` element represents the introductory section of the website.

It contains three main parts:

1. Logo
2. Navigation bar
3. Shopping cart link

The logo displays the website name UNIBIC.

```html
<div class="logo">
    <h1>UNIBIC<span>.</span></h1>
    <p>Freshness in Every Bite!</p>
</div>
```

- `<div>` creates a container for grouping elements.
- `<h1>` represents the main heading.
- `<span>` is used to style a specific part of text.
- `<p>` represents a paragraph.

### 5.4 Navigation Bar

```html
<nav class="navbar">
    <a href="#home">Home</a>
    <a href="#biscuits">Biscuits</a>
    <a href="#fruits">Fruits</a>
    <a href="#vegetables">Vegetables</a>
    <a href="#chocolates">Chocolates</a>
    <a href="#drinks">Drinks</a>
</nav>
```

The `<nav>` element defines the navigation links of the website.

The `<a>` element is used to create hyperlinks.

The `href` attribute specifies the destination of each link.

For example:

```html
<a href="#fruits">Fruits</a>
```

When the user clicks on Fruits, the browser moves to the HTML section having:

```html
id="fruits"
```

This is called internal page navigation.

### 5.5 Hero Section

```html
<section class="hero" id="home">
    <div class="hero-content">
        <h2>Good Food, Good Mood!</h2>

        <p>
            Discover fresh fruits, healthy vegetables,
            delicious biscuits, chocolates and refreshing drinks
            at one place.
        </p>

        <a href="#products" class="shop-btn">Shop Now</a>
    </div>
</section>
```

The hero section is the main banner displayed below the navigation bar.

It contains:

- A heading
- A short introduction
- A Shop Now link

The `id="home"` attribute allows the Home navigation link to move to this section.

The `class="shop-btn"` attribute allows CSS to style the Shop Now link like a button.

### 5.6 Offers Section

```html
<section class="offer">
    <h2>Special Offers</h2>

    <p>
        Enjoy amazing deals on your favourite food products.
    </p>

    <a href="#products" class="offer-btn">Explore Deals</a>
</section>
```

This section displays promotional information about the website.

The `<section>` element groups related content together.

The `offer` class is used to apply background colour, padding, margin and other styling properties through CSS.

### 5.7 Main Product Section

```html
<main class="main-content" id="products">
```

The `<main>` element represents the main content of the webpage.

It contains the product categories and their respective product cards.

The `id="products"` attribute is used by the Shop Now and Explore Deals links.

### 5.8 Product Categories

The website contains five main product categories:

1. Biscuits and Cookies
2. Fresh Fruits
3. Fresh Vegetables
4. Chocolates and Sweets
5. Drinks and Beverages

Each category is created using the `<section>` element.

Example:

```html
<section class="product-section" id="biscuits">

    <h2>Biscuits & Cookies</h2>

    <div class="product-grid">

        <div class="product-card">

            <img src="IMAGE_URL" alt="Chocolate Cookies">

            <h3>Chocolate Cookies</h3>

            <p>Delicious chocolate cookies.</p>

            <h4>₹120 / Pack</h4>

            <a href="#products" class="buy-btn">
                Add to Cart
            </a>

        </div>

    </div>

</section>
```

**Explanation:**

- `<section>` creates a separate product category.
- `<h2>` displays the category heading.
- `<div class="product-grid">` creates a container for product cards.
- `<div class="product-card">` represents one individual product.
- `<img>` displays the product image.
- `src` specifies the image location.
- `alt` provides alternative text if the image cannot be displayed.
- `<h3>` displays the product name.
- `<p>` displays the product description.
- `<h4>` displays the product price.
- `<a>` creates the Add to Cart link.

The same structure is repeated for all five categories.

### 5.9 Product Images

Example:

```html
<img
    src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500"
    alt="Chocolate Cookies">
```

The `<img>` element is used to insert images into the webpage.

It uses two important attributes:

- `src`: Specifies the image URL.
- `alt`: Provides alternative text describing the image.

The images in this project are loaded from Unsplash through external image URLs. Therefore, an internet connection is required to display them.

### 5.10 Why Choose Us Section

```html
<section class="features">

    <h2>Why Choose UNIBIC?</h2>

    <div class="feature-container">

        <div class="feature-box">
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered.</p>
        </div>

    </div>

</section>
```

This section highlights the main advantages of the website.

It contains three feature boxes:

- Fast Delivery
- Fresh Products
- Best Prices

The `feature-container` class groups the feature boxes together.

### 5.11 Footer Section

```html
<footer class="footer">

    <h2>UNIBIC</h2>

    <p>Freshness in Every Bite!</p>

    <div class="footer-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
    </div>

    <p>Contact: support@unibic.example</p>

    <p class="copyright">
        &copy; 2026 UNIBIC Food Store. All Rights Reserved.
    </p>

</footer>
```

The `<footer>` element represents the bottom section of the webpage.

It contains:

- Website name
- Tagline
- Navigation links
- Contact information
- Copyright information

The `&copy;` HTML entity displays the copyright symbol (©).

The contact address is a placeholder for this educational project.

## 6. Detailed Explanation of CSS Code

### 6.1 Universal Selector

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}
```

The universal selector `*` applies CSS properties to all HTML elements.

**Properties:**

- `margin: 0` removes default outer spacing.
- `padding: 0` removes default inner spacing.
- `box-sizing: border-box` includes padding and border within the specified width and height.
- `scroll-behavior: smooth` makes internal page navigation scroll smoothly.

### 6.2 Body Styling

```css
body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f8faf5;
    color: #333333;
    line-height: 1.6;
}
```

The body selector styles the complete webpage.

- `font-family` defines the text font.
- `background-color` sets the background colour.
- `color` sets the default text colour.
- `line-height` controls the vertical spacing between lines.

### 6.3 Header Styling

```css
.header {
    background-color: #ffffff;
    padding: 15px 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}
```

The `.header` selector targets the element having the class name `header`.

**Important properties:**

- `background-color` gives the header a white background.
- `padding` creates space inside the header.
- `display: flex` arranges the child elements using Flexbox.
- `justify-content: space-between` distributes the elements with space between them.
- `align-items: center` vertically aligns the elements.
- `flex-wrap: wrap` allows elements to move to the next line when necessary.
- `gap` controls the spacing between flex items.

### 6.4 Class Selector

Example:

```css
.logo h1 {
    color: #247a3c;
    font-size: 32px;
    font-weight: bold;
    letter-spacing: 2px;
}
```

The class selector is represented by a dot (`.`).

Here, `.logo h1` targets the heading inside the element having the class `logo`.

Properties:

- `color` changes the text colour.
- `font-size` changes the text size.
- `font-weight` controls the thickness of the text.
- `letter-spacing` controls the space between characters.

### 6.5 Element Selector

Example:

```css
body {
    font-family: Arial;
}
```

An element selector targets HTML elements directly using their tag names.

Other examples in this project include:

- `h1`
- `h2`
- `p`
- `img`

### 6.6 Descendant Selector

Example:

```css
.navbar a {
    text-decoration: none;
    color: #333333;
}
```

The descendant selector targets all `<a>` elements present inside the element having the class `navbar`.

It is used to style navigation links without affecting every link on the website.

### 6.7 Hover Pseudo-class

Example:

```css
.navbar a:hover {
    color: #247a3c;
}
```

The `:hover` pseudo-class applies styling when the mouse pointer moves over an element.

It is used in this project for:

- Navigation links
- Shopping cart
- Shop Now button
- Add to Cart button
- Footer links

This makes the website more interactive visually.

### 6.8 Background Image

```css
.hero {
    background-image: linear-gradient(
        rgba(0, 0, 0, 0.45),
        rgba(0, 0, 0, 0.45)
    ),
    url("IMAGE_URL");

    background-size: cover;
    background-position: center;
}
```

The `background-image` property adds an image to the hero section.

The `linear-gradient()` function creates a transparent dark overlay over the image so that the text remains readable.

- `background-size: cover` makes the image cover the complete section.
- `background-position: center` keeps the image centred.

### 6.9 CSS Box Model

The CSS Box Model is an important concept in Unit III.

Every HTML element is treated as a rectangular box.

It consists of four parts:

1. Content
2. Padding
3. Border
4. Margin

In this project:

```css
.product-card {
    border: 1px solid #eeeeee;
    padding: 15px;
    margin-bottom: 20px;
}
```

- Content: Product image, name, description and price.
- Padding: Space between the content and border.
- Border: Boundary around the product card.
- Margin: Space outside the product card.

The Box Model helps control the size and spacing of webpage elements.

### 6.10 Product Grid Layout

```css
.product-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}
```

CSS Grid is used to arrange product cards in rows and columns.

**Explanation:**

- `display: grid` activates CSS Grid.
- `grid-template-columns` defines the number and size of columns.
- `repeat(3, 1fr)` creates three equal-width columns.
- `gap: 25px` creates space between product cards.

The `fr` unit represents a fraction of the available space.

### 6.11 Product Card Styling

```css
.product-card {
    background-color: #ffffff;
    border: 1px solid #eeeeee;
    border-radius: 10px;
    padding: 15px;
    text-align: center;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.07);
    transition: 0.3s;
}
```

This CSS rule styles each product card.

- `background-color` gives the card a white background.
- `border` creates a light boundary.
- `border-radius` rounds the corners.
- `padding` creates internal spacing.
- `text-align: center` aligns text in the centre.
- `box-shadow` adds a shadow effect.
- `transition` makes visual changes smoother.

### 6.12 Image Styling

```css
.product-card img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    border-radius: 7px;
}
```

- `width: 100%` makes the image occupy the full width of the card.
- `height: 190px` sets the image height.
- `object-fit: cover` fills the image area while maintaining its aspect ratio, cropping excess portions if required.
- `border-radius` rounds the image corners.

### 6.13 Transform Property

```css
.product-card:hover {
    transform: translateY(-7px);
}
```

The `transform` property changes the visual position or shape of an element.

Here, `translateY(-7px)` moves the product card upward by 7 pixels when the mouse pointer moves over it.

It creates a simple card-lifting effect.

### 6.14 Flexbox in Features Section

```css
.feature-container {
    display: flex;
    justify-content: space-around;
    gap: 20px;
    flex-wrap: wrap;
}
```

Flexbox is used to arrange the feature boxes horizontally.

- `display: flex` activates Flexbox.
- `justify-content: space-around` distributes space around the feature boxes.
- `gap` creates spacing between them.
- `flex-wrap: wrap` allows the boxes to move to another row when required.

### 6.15 Footer Styling

```css
.footer {
    background-color: #173d27;
    color: #ffffff;
    text-align: center;
    padding: 35px 20px;
}
```

The footer is given a dark green background and white text.

The `text-align: center` property aligns the footer content in the centre.

The padding creates space inside the footer.

### 6.16 Media Queries

Media queries are used to make websites responsive.

A responsive website adjusts its layout according to the screen size of the device.

**Tablet view:**

```css
@media (max-width: 900px) {

    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }

}
```

When the screen width is 900 pixels or less, the product grid changes from three columns to two columns.

**Mobile view:**

```css
@media (max-width: 600px) {

    .product-grid {
        grid-template-columns: 1fr;
    }

}
```

When the screen width is 600 pixels or less, the product grid displays one product per row.

This improves the website's appearance on smaller screens.

## 7. Important CSS Selectors Used

| Selector | Example | Purpose |
|---|---|---|
| Universal | `*` | Selects all elements |
| Element | `body` | Selects HTML elements |
| Class | `.header` | Selects elements with a particular class |
| ID | `#home` | Selects an element with a particular ID |
| Descendant | `.navbar a` | Selects links inside navigation |
| Hover | `a:hover` | Applies styling on mouse hover |
| Child | `.hero > p` | Selects direct child paragraphs |

## 8. Important CSS Properties Used

| CSS Property | Purpose |
|---|---|
| `color` | Changes text colour |
| `background-color` | Changes background colour |
| `font-family` | Defines the font |
| `font-size` | Sets text size |
| `font-weight` | Controls text thickness |
| `text-align` | Aligns text |
| `margin` | Creates outer spacing |
| `padding` | Creates inner spacing |
| `border` | Adds a boundary |
| `border-radius` | Rounds corners |
| `box-shadow` | Adds shadow |
| `display` | Defines element display behaviour |
| `flex-direction` | Sets the direction of flex items |
| `justify-content` | Aligns items along the main axis |
| `align-items` | Aligns items along the cross axis |
| `grid-template-columns` | Defines grid columns |
| `gap` | Sets spacing between items |
| `transition` | Creates smooth visual changes |
| `transform` | Changes visual position or shape |
| `object-fit` | Controls how images fit inside containers |

## 9. Working of the Website

The basic working process of the UNIBIC website is:

1. The browser opens the `index.html` file.
2. The browser reads the HTML structure.
3. The external `style.css` file is loaded.
4. CSS rules are applied to the HTML elements.
5. The browser displays the designed webpage.
6. The user can navigate between different product categories using internal links.
7. Hover effects appear when the user moves the mouse over certain elements.

The website is currently a static front-end project. It does not have a working shopping cart, payment system, product database or order processing functionality.

## 10. Features of the Project

- Simple and attractive user interface.
- Separate food and grocery categories.
- Product images and descriptions.
- Sample product prices.
- Navigation through internal links.
- Promotional banner.
- Hover effects on buttons and product cards.
- Responsive layout for desktop, tablet and mobile.
- External CSS for better code organisation.

## 11. Limitations of the Project

Although the website provides a basic e-commerce interface, it has some limitations:

1. The shopping cart is only a visual element.
2. Add to Cart buttons do not actually add products.
3. There is no search functionality.
4. There is no login or registration system.
5. There is no payment gateway.
6. There is no database to store product information.
7. Product images require an internet connection.

These limitations exist because the project is developed using only HTML and CSS.

## 12. Future Scope

The project can be improved in the future by adding:

- JavaScript for shopping cart functionality.
- Search and product filtering.
- User login and registration.
- Product quantity selection.
- Online payment integration.
- Backend development.
- Database connectivity.
- Order tracking system.

These improvements can convert the current static website into a more functional e-commerce application.

## 13. Conclusion

The UNIBIC Food and Grocery E-commerce Website is a beginner-level front-end web development project created using HTML5 and CSS3.

Through this project, I learned how to structure a webpage using HTML and style it using CSS. I also understood the practical implementation of CSS selectors, text formatting, colours, backgrounds, the Box Model, Flexbox, Grid Layout, pseudo-classes, transitions and media queries.

This project helped me understand the basic concepts of Web Technology and how HTML and CSS work together to create a user-friendly website.

---

**Project Name:** UNIBIC – Food & Grocery E-commerce Website

**Course:** B.Tech CSE (AI & ML)

**Year:** First Year

**Semester:** First Semester

**Technologies:** HTML5 and CSS3

**Project Type:** Front-End Web Development