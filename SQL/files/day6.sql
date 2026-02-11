-- joins:
-- joins is used to combine two or more tables based on matched common column values.
-- rules for joins:
-- 1.common column name must be there
-- 2.datatypes must be same for both the tables. 
-- types of joins: 
-- 1.inner join => common values will be displayed in both the tables
-- syntax:
-- select column1,column2,..columnn from first table_name inner join  second table_name ON table1.column name = table2.column name;
-- 2.outer join 
-- right outer join => it will display all records in the right side table and matched records in the left side table
-- left outer join => it will display all records in the left side table and matched records in the right side table.
-- full outer join:(with the help of union can do it)
-- both the table records with uncommon values will be shown.

use sla;
CREATE TABLE airport (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    address VARCHAR(200),
    salary DECIMAL(10,2)
);

INSERT INTO airport (id, name, age, address, salary) VALUES
(1, 'Ramesh Kumar', 34, 'Chennai', 45000.00),
(2, 'Anitha Raj', 29, 'Bangalore', 52000.00),
(3, 'Suresh Babu', 41, 'Hyderabad', 60000.00),
(4, 'Meena Devi', 36, 'Mumbai', 55000.00),
(5, 'Vikram Singh', 30, 'Delhi', 47000.00),
(6, 'Lakshmi Nair', 27, 'Kochi', 43000.00),
(7, 'Karthik Sharma', 39, 'Pune', 58000.00);