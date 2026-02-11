use sla;
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(50)
);
INSERT INTO products VALUES
(1,'Laptop'),
(2,'Mobile'),
(3,'Tablet'),
(4,'Keyboard'),
(5,'Mouse'),
(6,'Monitor'),
(7,'Printer'),
(8,'Camera'),
(9,'Speaker'),
(10,'Headphone');
select * from products;
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    product_id INT,
    quantity INT
);
INSERT INTO orders VALUES
(101,1,2),
(102,2,1),
(103,3,5),
(104,5,3),
(105,6,1),
(106,11,2),
(107,12,4),
(108,2,2),
(109,3,1),
(110,7,2),
(111,8,1),
(112,15,3);
select * from orders;
-- common rows=> Inner join
SELECT * FROM products INNER JOIN orders ON products.product_id = orders.product_id;

-- uncommon rows
SELECT * FROM products p LEFT JOIN orders o ON p.product_id = o.product_id WHERE o.product_id IS NULL
UNION
SELECT * FROM orders o LEFT JOIN products p ON o.product_id = p.product_id WHERE p.product_id IS NULL;

CREATE TABLE placementsss(
    student_name VARCHAR(50),
    mark INT,
    qualified_or_not VARCHAR(10),
    trainer_name VARCHAR(50),
    age INT,
    gender VARCHAR(10)
);
INSERT INTO placementsss VALUES
('Arun', 85, 'Yes', 'Ramesh', 21, 'Male'),
('Priya', 72, 'Yes', 'Kavitha', 22, 'Female'),
('Kumar', 40, 'No', 'Ramesh', 23, 'Male'),
('Divya', 90, 'Yes', 'Kavitha', 21, 'Female'),
('Suresh', 55, 'No', 'Ramesh', 24, 'Male');
SELECT * FROM placementsss;
CREATE VIEW placement_views AS
SELECT student_name, mark, qualified_or_not
FROM placementsss;
SELECT * FROM placement_views;

CREATE TABLE PizzaDetailss (
    Pizza_ID INT PRIMARY KEY,
    Name VARCHAR(50),
    Size VARCHAR(10),
    Crust VARCHAR(20),
    Toppings VARCHAR(100),
    Price DECIMAL(5,2),
    Vegetarian VARCHAR(3) -- Yes or No
);
INSERT INTO PizzaDetailss (Pizza_ID, Name, Size, Crust, Toppings, Price, Vegetarian) VALUES
(1, 'Margherita', 'Medium', 'Classic', 'Cheese, Tomato', 8.99, 'Yes'),
(2, 'Pepperoni Feast', 'Large', 'Thin', 'Pepperoni, Cheese', 12.99, 'No'),
(3, 'Veggie Supreme', 'Large', 'Thick', 'Onion, Bell Pepper, Olive', 11.49, 'Yes'),
(4, 'BBQ Chicken', 'Medium', 'Cheese Burst', 'Chicken, BBQ Sauce', 13.99, 'No'),
(5, 'Hawaiian Delight', 'Medium', 'Classic', 'Ham, Pineapple', 12.49, 'No'),
(6, 'Farmhouse', 'Small', 'Thin', 'Tomato, Corn, Mushroom', 7.99, 'Yes'),
(7, 'Chicken Tikka', 'Large', 'Stuffed', 'Chicken, Tikka Sauce, Onion', 14.49, 'No'),
(8, 'Cheese Lovers', 'Medium', 'Classic', 'Mozzarella, Cheddar', 9.49, 'Yes'),
(9, 'Spicy Veggie', 'Medium', 'Thin', 'Jalapeños, Onion, Capsicum', 10.49, 'Yes'),
(10, 'Meat Lover’s', 'Large', 'Thick', 'Pepperoni, Ham, Bacon', 15.99, 'No'),
(11, 'Double Cheese', 'Small', 'Cheese Burst', 'Extra Cheese', 8.49, 'Yes'),
(12, 'Mexican Green Wave', 'Medium', 'Stuffed', 'Onion, Capsicum, Jalapeños', 10.99, 'Yes'),
(13, 'Buffalo Chicken', 'Medium', 'Classic', 'Chicken, Buffalo Sauce, Onion', 12.99, 'No'),
(14, 'Paneer Tandoori', 'Medium', 'Thin', 'Paneer, Onion, Spices', 11.99, 'Yes'),
(15, 'Sausage Supreme', 'Large', 'Thick', 'Sausage, Pepper, Cheese', 13.99, 'No'),
(16, 'Garden Fresh', 'Small', 'Classic', 'Tomato, Capsicum, Corn', 7.49, 'Yes'),
(17, 'Chicken Supreme', 'Medium', 'Stuffed', 'Chicken, Onion, Cheese', 13.49, 'No'),
(18, 'Classic Cheese', 'Small', 'Classic', 'Cheese', 6.99, 'Yes'),
(19, 'Peri Peri Veg', 'Medium', 'Cheese Burst', 'Peri Peri Sauce, Veggies', 11.49, 'Yes'),
(20, 'Bacon BBQ', 'Large', 'Thick', 'Bacon, BBQ Sauce, Cheese', 14.99, 'No'),
(21, 'Triple Veggie', 'Medium', 'Thin', 'Olive, Onion, Tomato', 10.49, 'Yes'),
(22, 'Pepperoni Classic', 'Small', 'Classic', 'Pepperoni, Cheese', 9.49, 'No'),
(23, 'Spicy Paneer', 'Medium', 'Stuffed', 'Paneer, Jalapeños, Spices', 12.49, 'Yes'),
(24, 'Seafood Special', 'Large', 'Thin', 'Shrimp, Crab, Cheese', 16.99, 'No'),
(25, 'Corn & Cheese', 'Small', 'Classic', 'Corn, Cheese', 7.99, 'Yes'),
(26, 'All Meat Combo', 'Large', 'Cheese Burst', 'Pepperoni, Bacon, Sausage', 16.49, 'No'),
(27, 'Tomato Basil', 'Medium', 'Thin', 'Tomato, Basil, Cheese', 9.99, 'Yes'),
(28, 'Chicken & Mushroom', 'Medium', 'Classic', 'Chicken, Mushroom, Cheese', 13.49, 'No'),
(29, 'Deluxe Veggie', 'Large', 'Thick', 'Capsicum, Onion, Olive, Tomato', 12.99, 'Yes'),
(30, 'Fiery Chicken', 'Medium', 'Stuffed', 'Spicy Chicken, Jalapeños, Cheese', 14.49, 'No');
select * from PizzaDetailss;

-- 1.How many pizzas are there for each crust type?
SELECT Crust, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Crust;

-- 2.Average price of pizzas grouped by size
SELECT Size, AVG(Price) AS AvgPrice FROM PizzaDetailss GROUP BY Size;

-- 3.How many vegetarian and non-vegetarian pizzas are available?
SELECT Vegetarian, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Vegetarian;

-- 4. Size and vegetarian combinations with average price under $10
SELECT Size, Vegetarian, AVG(Price) AS AvgPrice FROM PizzaDetailss GROUP BY Size, Vegetarian HAVING AVG(Price) < 10;

-- 5.Crusts where both vegetarian and non-vegetarian pizzas exist
SELECT Crust FROM PizzaDetailss GROUP BY Crust HAVING COUNT(DISTINCT Vegetarian) = 2;

-- 6.Sizes where total number of pizzas > 8
SELECT Size, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Size HAVING COUNT(*) > 8;

-- 7.Vegetarian pizzas grouped by crust having average price above $11
SELECT Crust, AVG(Price) AS AvgPrice FROM PizzaDetailss WHERE Vegetarian = 'Yes' GROUP BY Crust HAVING AVG(Price) > 11;

-- 8.Crusts where maximum pizza price is over $14
SELECT Crust, MAX(Price) AS MaxPrice FROM PizzaDetailss GROUP BY Crust HAVING MAX(Price) > 14;

-- 9.Size–crust combinations with more than 2 pizzas
SELECT Size, Crust, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Size, Crust HAVING COUNT(*) > 2;

-- 10.Vegetarian types where total pizzas are less than 10
SELECT Crust, COUNT(*) AS VegPizzaCount FROM PizzaDetailss WHERE Vegetarian = 'Yes' GROUP BY Crust HAVING COUNT(*) < 10;

-- 11.Crusts with average price between $10 and $13
SELECT Crust, AVG(Price) AS AvgPrice FROM PizzaDetailss GROUP BY Crust HAVING AVG(Price) BETWEEN 10 AND 13;

-- 12.Sizes where the average price is more than $12
SELECT Size, AVG(Price) AS AvgPrice FROM PizzaDetailss GROUP BY Size HAVING AVG(Price) > 12;

-- 13.Crust types used in more than 5 pizzas
SELECT Crust, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Crust HAVING COUNT(*) > 5;

-- 14.Total price of all pizzas grouped by size
SELECT Size, SUM(Price) AS TotalPrice FROM PizzaDetailss GROUP BY Size;

-- 15.Count how many pizzas have each unique size
SELECT Size, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Size;

-- 16.Minimum price for each crust type
SELECT Crust, MIN(Price) AS MinPrice FROM PizzaDetailss GROUP BY Crust;

-- 17.All crust types and number of vegetarian pizzas for each
SELECT Crust, COUNT(*) AS VegPizzaCount FROM PizzaDetailss WHERE Vegetarian = 'Yes' GROUP BY Crust;

-- 18.Total pizzas by size and vegetarian type
SELECT Size, Vegetarian, COUNT(*) AS PizzaCount FROM PizzaDetailss GROUP BY Size, Vegetarian;

-- 19.Average price for each crust type
SELECT Crust, AVG(Price) AS AvgPrice FROM PizzaDetailss GROUP BY Crust;











