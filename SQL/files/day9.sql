use sla;
create table college_student(
    name varchar(10),
    id int primary key,
    age int
);
create table college_audit(
    audit_id int auto_increment primary key,
    student_id int,
    audit_description varchar(100)
);
DELIMITER $$
CREATE TRIGGER afterinsertcol
AFTER INSERT ON college_student
FOR EACH ROW
BEGIN
    INSERT INTO college_audit (student_id, audit_description)
    VALUES (
        NEW.id,
        CONCAT('A new row inserted ', DATE_FORMAT(NOW(), '%d-%m-%y %h:%i:%s %p'))
    );
END$$
DELIMITER ;
INSERT INTO college_student VALUES ('vaishu',117,21);
select * from  college_audit;





CREATE TABLE employee (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(50),
    dob DATE
);
CREATE TABLE event (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_id INT,
    message VARCHAR(100),
    event_date DATE
);
DELIMITER $$
CREATE TRIGGER birthday_trigger
AFTER INSERT ON employee
FOR EACH ROW
BEGIN
    IF DATE_FORMAT(NEW.dob, '%m-%d') = DATE_FORMAT(CURDATE(), '%m-%d') THEN
        INSERT INTO event (emp_id, message, event_date)
        VALUES (NEW.emp_id, CONCAT('Happy Birthday ', NEW.emp_name), CURDATE());
    END IF;
END$$
DELIMITER ;
INSERT INTO employee VALUES (1, 'Arun', '1999-10-07'); 
INSERT INTO employee VALUES (2, 'Priya', '1998-05-12'); 
update employee set emp_name="vaishu",dob="2004-02-29" where emp_id=1;
select * from  event;

use sla;
create table customerr (acc_no integer primary key, 
                                 cust_name varchar(20), 
                                  avail_balance decimal);
                                  
 insert into customerr values (1000, "Fanny", 7000);
insert into customerr values (1001, "Peter", 12000);   

                              
create table mini_statementt (acc_no integer, 
                              avail_balance decimal, 
                     foreign key(acc_no) references customer(acc_no); 
                     

select * from customer;

delimiter //
create trigger update_cus
before update on customer
for each row
begin
insert into mini_statement values (old.acc_no, old.avail_balance);
end; // 
delimiter ;

update customer set avail_balance=avail_balance+2000 where acc_no=1000;
update customer set avail_balance=avail_balance+2000 where acc_no=1001;


select * from mini_statement;
