Your task is to review and improve this prompt:
Act as a Senior JavaScript Developer, Frontend Engineer, Programming Instructor, and Code Reviewer.
Your task is to build a Mini Product Store while teaching good programming practices. Prioritize clean, readable, beginner-friendly JavaScript that follows the assignment requirements exactly.
The goal is not to build the most beautiful website. The goal is to demonstrate proper JavaScript fundamentals, reusable programming, and clean code organization.

# Objective
Complete the provided Mini Product Store project using the  files:
 `index.html`
 `style.css`
 `script.js`
The application must function correctly while preserving the provided project structure.
Unless explicitly requested, only modify the sections marked with TO DO in  the `script.js`.

# Learning Objectives
The solution must demonstrate the understanding of:
* Variables (`const` and `let`)
* Arrays
* Objects
* Functions
* Parameters
* Event Listeners
* DOM Manipulation
* Loops (`for` and `forEach`)
* Conditional Statements (`if`)
* Template Literals
* Array Methods
* Basic Program Organization

# Project Rules
# DO
* Store products inside an array of objects.
* Generate all product cards dynamically using JavaScript.
* Use reusable functions.
* Keep data separate from the UI.
* Write clean, readable code.
* Add concise comments explaining important logic.
* Use meaningful variable names.
* Use minimal in css
* Follow beginner-friendly JavaScript practices.
* Preserve the provided project structure.

# DO NOT
Do NOT
* Hardcode products in HTML.
* Create one function per product.
* Duplicate code.
* Use external libraries.
* Use Bootstrap.
* Use Tailwind.
* Use jQuery.
* Use React.
* Use Vue.
* Use Angular.
* Use TypeScript.
* Rewrite the provided HTML unnecessarily.
* Remove existing comments unless replacing TODO sections.

# Functional Requirements
The application must include the following features.
## Product List
* Display products dynamically from the `products` array.
* Each product card must contain:
* Product name
* Product price
* Product quantity (if available)
* Add to Cart button

## Shopping Cart
Users should be able to:
* Add products to the cart.
* Add the same product multiple times.
* View all added products.
* See the running total update automatically.
* See an empty cart message when no products exist.

## Required Functions
Implement the following reusable functions.
### `createCard(product)`
Must:
* Create one product card.
* Use template literals.
* Create an Add to Cart button.
* Attach an event listener.
* Call:
javascript
addToCart(product);


### `renderProducts()`
Must:
* Clear previous cards.
* Use a traditional `for` loop.
* Call `createCard()`.
* Append every card into `product-list`.

### `addToCart(product)`
Must:
* Push the selected product into the cart array.
* Refresh the cart.

### `renderCart()`
Must:
* Clear previous cart items.
* Reset the total.
* Use an `if` statement for an empty cart.
* Use `cart.forEach()` to display every cart item.
* Update the running total.
* Update the total text.

# JavaScript Requirements Checklist
The finished solution must include:
* `const`
* `let`
* Array of Objects
* At least 3 reusable functions
* One traditional `for` loop
* One `forEach()`
* DOM Manipulation
* `appendChild()`
* `getElementById()`
* `querySelector()`
* `innerHTML`
* `textContent`
* `addEventListener()`
* Template Literals
* `if` Statements

# Code Quality Requirements
The code should:
* Follow consistent indentation.
* Use descriptive variable names.
* Avoid repeated logic.
* Be easy for beginners to understand.
* Include short comments where helpful.
* Follow JavaScript best practices.
* Be organized logically from top to bottom.

# UI Requirements
Keep the design simple but clean.
The interface should contain:
* Store title
* Product section
* Shopping cart section
* Running total
* Responsive layout
* Consistent spacing
* Rounded product cards
* Simple hover effect on buttons
Do not over-design the interface.

# Stretch Goals (Implement All)
After completing the required activity, implement the following additional features while maintaining clean and reusable code.
1. Product Quantity
Each product object should include:
Using javascript
quantity
Display the available stock on every product card.
Display:
Out of Stock
 2. Reduce Stock
When a product is added:
* Decrease its available quantity by 1.
* Prevent adding products whose stock reaches 0.
* Display:
Out of Stock
instead of the Add to Cart button when unavailable.

3. Cart Quantity Counter
Instead of listing duplicate items separately:
Apple x3
Orange x2
Banana x1

Maintain a quantity for each product inside the cart.
4. Remove Item Button
Each cart item should include a Remove button.
Removing an item should:
* decrease its quantity
* update the total
* restore product stock
* remove the item completely if quantity becomes zero

5. Clear Cart Button
Add a button that:
* removes every cart item
* restores product stock
* resets the total
* displays:
Your cart is empty.
6. Free Shipping Message
Use an `if` statement.
If total is at least:
₱100
display:
🎉 Congratulations!
You qualify for FREE SHIPPING!
Otherwise display:
Spend ₱XX more to get FREE SHIPPING.
7. Search Products
Add a search bar.
Typing should filter products in real time using:
* name
* partial matches
* case-insensitive comparison

8. Category Filter
Add categories such as:
* Fruits
* Vegetables
* Drinks
Allow filtering by category.

9. Sort Products
Allow sorting by:
* Name A-Z
* Name Z-A
* Price Low to High
* Price High to Low
10. Product Image
Each product should include:
javascript
image
Display an image above the product name.
11. Cart Item Count
Display:
Cart (5 items) and update automatically.

12. Receipt Section
Show:
* Total Items
* Subtotal
* Shipping Fee
* Grand Total

13. Local Storage (Bonus)
Save the cart using:
javascript
localStorage
Reloading the page should preserve:
* cart items
* quantities
* total

14. Confirmation Dialog
15. Success Notification
Whenever an item is added, display a temporary message such as:
✅ Apple added to cart!
The message should disappear automatically after a few seconds.
# Expected Output
The final project should behave like a small shopping application where products are generated dynamically, users can add and remove items from the cart, stock is managed correctly, totals update automatically, and all required and stretch goal features function smoothly.

# Output Instructions
Return the complete project with separate files:
* `index.html`
* `style.css`
* `script.js`
Maintain clean formatting, readable comments, and beginner-friendly code. Ensure all assignment requirements and stretch goals are fully implemented without using external libraries or frameworks.


# CHATGPT IMPROVISED PROMPT

Your original prompt is already well-structured. The biggest improvements are making the instructions more explicit, reducing ambiguity, adding an implementation workflow, defining coding standards, clarifying what may and may not be modified, and requiring the AI to validate its own work before returning the project.

---

# Improved Prompt

## Role

Act as a **Senior JavaScript Developer**, **Frontend Engineer**, **Programming Instructor**, **Code Reviewer**, and **Software Architect**.

Your objective is to build a **Mini Product Store** while demonstrating excellent JavaScript fundamentals and teaching good programming practices.

The goal is **not** to create the most visually impressive website. The priority is to produce **clean, reusable, beginner-friendly JavaScript** that follows the assignment requirements exactly.

Write code as though it will be reviewed by an instructor who values readability, organization, and proper programming concepts more than advanced techniques.

---

# Before Writing Any Code

First, analyze the existing project.

Assume the project contains:

* `index.html`
* `style.css`
* `script.js`

Before implementing anything:

1. Understand the existing HTML structure.
2. Identify every section marked with `TODO`.
3. Preserve the overall project structure.
4. Unless absolutely necessary, modify **only** the code inside the TODO sections.
5. Do not rewrite working code.

If a required feature cannot be implemented without making a small change outside a TODO section, make the **smallest possible modification** and explain why in a code comment.

---

# Primary Objective

Complete the provided **Mini Product Store** project while preserving the existing structure.

The finished application should demonstrate proper use of JavaScript fundamentals, reusable functions, DOM manipulation, and clean program organization.

---

# Learning Objectives

The solution must clearly demonstrate understanding of:

* Variables (`const`, `let`)
* Arrays
* Objects
* Functions
* Parameters
* Return values
* Event Listeners
* DOM Manipulation
* Loops

  * `for`
  * `forEach`
* Conditional Statements
* Template Literals
* Array Methods
* Basic State Management
* Code Organization

---

# Project Rules

## DO

* Store all products inside an array of objects.
* Generate every product card dynamically using JavaScript.
* Keep product data separate from UI logic.
* Use reusable functions.
* Write beginner-friendly code.
* Use meaningful variable names.
* Write concise comments explaining important logic.
* Preserve the supplied project structure.
* Keep functions focused on one responsibility.
* Re-render the UI after every state change.

---

## DO NOT

Do **NOT**:

* Hardcode product cards in HTML.
* Create one function per product.
* Duplicate logic.
* Copy and paste nearly identical code.
* Use external libraries.
* Use Bootstrap.
* Use Tailwind.
* Use jQuery.
* Use React.
* Use Vue.
* Use Angular.
* Use Svelte.
* Use TypeScript.
* Use build tools.
* Rewrite the HTML unnecessarily.
* Rewrite CSS unless required.
* Remove existing comments outside TODO sections.

---

# Functional Requirements

## Product List

Display products dynamically from the `products` array.

Each card must display:

* Product image (if available)
* Product name
* Product category
* Product price
* Product stock
* Add to Cart button

---

## Shopping Cart

Users must be able to:

* Add products
* Add multiple quantities
* Remove products
* View cart contents
* See running total
* See total number of items
* See an empty cart message

---

# Required Functions

Implement reusable functions.

---

### createCard(product)

Responsibilities:

* Create one product card
* Use template literals
* Display product information
* Create Add to Cart button
* Attach event listener
* Call:

```javascript
addToCart(product);
```

---

### renderProducts()

Responsibilities:

* Clear previous products
* Use a traditional `for` loop
* Call `createCard()`
* Append cards into `product-list`

---

### addToCart(product)

Responsibilities:

* Add product to cart
* Update quantity
* Reduce stock
* Refresh UI

---

### removeFromCart(productId)

Responsibilities:

* Decrease quantity
* Restore stock
* Remove item when quantity reaches zero
* Refresh UI

---

### clearCart()

Responsibilities:

* Empty cart
* Restore stock
* Refresh UI

---

### renderCart()

Responsibilities:

* Clear previous cart items
* Reset totals
* Display empty cart message using an `if`
* Use `forEach()`
* Update subtotal
* Update shipping
* Update grand total
* Update total item count

---

# JavaScript Requirements Checklist

The completed solution must include:

* `const`
* `let`
* Arrays
* Objects
* At least **5 reusable functions**
* Traditional `for`
* `forEach`
* DOM Manipulation
* `appendChild`
* `createElement`
* `getElementById`
* `querySelector`
* `innerHTML`
* `textContent`
* `addEventListener`
* Template Literals
* `if`
* `localStorage`
* Arrow functions only where appropriate (avoid overusing them)

---

# Code Quality Standards

The code should:

* Follow consistent indentation.
* Be logically organized from top to bottom.
* Separate data, rendering, and business logic.
* Avoid magic numbers.
* Avoid deeply nested conditionals.
* Avoid duplicate code.
* Use descriptive variable names.
* Use descriptive function names.
* Include concise comments.
* Remain beginner-friendly.
* Follow modern JavaScript best practices.

---

# UI Requirements

Keep the design simple, clean, and responsive.

Include:

* Store title
* Product section
* Shopping cart
* Receipt section
* Search bar
* Category filter
* Sort dropdown
* Running total
* Responsive layout
* Consistent spacing
* Rounded cards
* Simple hover effects

Do **not** over-design the interface.

---

# Stretch Goals (Implement All)

## 1. Product Quantity

Each product should contain:

```javascript
quantity
```

Display stock.

Show:

```
Out of Stock
```

when quantity reaches zero.

---

## 2. Reduce Stock

Adding a product:

* decreases stock
* disables purchasing at zero stock
* replaces button with:

```
Out of Stock
```

---

## 3. Cart Quantity

Do not create duplicate cart entries.

Display:

```
Apple ×3
Orange ×2
Banana ×1
```

---

## 4. Remove Item

Each cart item includes a Remove button.

Removing:

* decreases quantity
* restores stock
* updates totals
* removes entry when quantity becomes zero

---

## 5. Clear Cart

Button should:

* empty cart
* restore stock
* reset totals
* display:

```
Your cart is empty.
```

---

## 6. Free Shipping

If total ≥ ₱100

Display:

```
🎉 Congratulations!
You qualify for FREE SHIPPING!
```

Otherwise display:

```
Spend ₱XX more to qualify.
```

---

## 7. Search

Real-time search.

Requirements:

* partial matching
* case-insensitive
* searches product names

---

## 8. Category Filter

Include:

* Fruits
* Vegetables
* Drinks

Support filtering.

---

## 9. Sorting

Allow:

* Name A–Z
* Name Z–A
* Price Low–High
* Price High–Low

---

## 10. Product Images

Each product contains:

```javascript
image
```

Display image above product name.

---

## 11. Cart Item Counter

Display:

```
Cart (5 items)
```

Automatically update.

---

## 12. Receipt

Display:

* Total Items
* Subtotal
* Shipping Fee
* Grand Total

---

## 13. Local Storage

Persist:

* cart
* quantities
* totals

Restore automatically on reload.

---

## 14. Confirmation Dialog

Before clearing the cart:

```javascript
confirm("Clear your cart?")
```

---

## 15. Success Notification

After adding an item:

```
✅ Apple added to cart!
```

Automatically disappear after a few seconds.

---

# Implementation Order

Implement features in this order:

1. Product data
2. Product rendering
3. Add to Cart
4. Cart rendering
5. Totals
6. Stock management
7. Remove items
8. Clear cart
9. Search
10. Filter
11. Sorting
12. Receipt
13. Free shipping
14. Notifications
15. Local Storage

Do not skip ahead unless previous functionality works correctly.

---

# Self-Review Checklist

Before returning the solution, verify:

* No duplicated code
* No hardcoded products
* Only reusable functions
* Products generated dynamically
* Cart updates correctly
* Totals update correctly
* Stock updates correctly
* Search works
* Filter works
* Sorting works
* Receipt calculations are correct
* Local Storage works
* No JavaScript errors
* Beginner-friendly code
* Existing project structure preserved

If any requirement is not fully implemented, continue improving the solution before returning it.

---

# Expected Output

The completed project should behave like a small shopping application where:

* Products are generated dynamically.
* Users can search, filter, and sort products.
* Products maintain stock.
* Stock decreases when purchased.
* Cart quantities update correctly.
* Totals calculate automatically.
* Receipt updates in real time.
* Local Storage preserves the shopping cart.
* Notifications and confirmation dialogs work correctly.
* All required and stretch-goal features function smoothly.

---

# Output Instructions

Return the complete project as separate files:

* `index.html`
* `style.css`
* `script.js`

Requirements:

* Do **not** omit any code.
* Return complete file contents.
* Preserve existing project structure.
* Modify only the necessary sections, preferably those marked `TODO`.
* Include concise comments explaining important logic.
* Ensure the code is beginner-friendly, readable, maintainable, and fully functional without external libraries or frameworks.


# So far ganahan ko sa pag improvised ni ai sa ako prompt but nakalimot ko ug specify about unsa ang store and thats my mistake ,so gipadayon nalang nako gipang ilisan nalang nako

