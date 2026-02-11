use sla;
CREATE TABLE employees3 (
    EmployeeID INT PRIMARY KEY,
    name VARCHAR(50),
    Department VARCHAR(50),
    Salary DECIMAL(10, 2)
);
INSERT INTO employees3 (EmployeeID, name, Department, Salary) VALUES
(1, 'Alice Johnson', 'HR', 60000.00),
(2, 'Bob Smith', 'HR', 70000.00),
(3, 'Charlie Brown', 'IT', 80000.00),
(4, 'David Wilson', 'IT', 90000.00),
(5, 'Eva Green', 'Sales', 50000.00),
(6, 'Frank White', 'Sales', 50000.00),
(7, 'Grace Black', 'IT', 80000.00);

-- What is the total salary paid in each department?
select Department,sum(Salary) from employees3 group by department;

-- What is the average salary of employees in each department?
select Department,avg(Salary) from employees3 group by department;


-- What is the highest salary in each department?
select Department,max(Salary) from employees3 group by department;


-- What is the lowest salary in each department?
select Department,min(Salary) from employees3 group by department;

-- How many employees are there in each department?
select Department,count(name) from employees3 group by Department;


-- How many distinct salary values are there in each department?
select Department ,count(distinct Salary) from employees3 group by department;

-- Which departments have more than 2 employees?
select department, count(department) as DEPT from employees3 group by department having DEPT > 2;

-- Which departments have a total salary greater than 150000?
select department , sum(salary) from employees3 group by department having sum(salary) > 150000;

-- Which departments have an average salary greater than 70000?
select department , avg(salary) from employees3 group by department having avg(salary) > 70000;

-- Which departments have a maximum salary less than 90000?
select department , max(salary) from employees3 group by department having max(salary) < 90000;








