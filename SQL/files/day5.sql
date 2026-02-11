-- views:
-- views means a virtual table.
-- views used to restrict the particular data to another users.
-- more than once views can be created for a table.
-- view can able to create,update and delete.
-- views cannot able to be inserted.
-- syntax:
-- select views viewname as column1,column2,...
use sla;
create table rec(id int,name varchar(100),age int,location varchar(10));
drop table rec;
create table record(id int,name varchar(30),age int,location varchar(100),marks int,course varchar(100));
insert into record values(1,"vaishu",21,"sirkali",88,"react"),(2,"sandy",22,"kumbakonam",99,"react"),(3,"surya",20,"chennai",90,"java"),
(4,"shobika",19,"coimbatore",80,"python"),(5,"tejashree",20,"banglore",70,"testing"),(6,"yaana",21,"chennai",97,"python");

create view v1 as select name,marks,course  from record; -- student access
select * from record; -- employee access
select * from v1;
-- tejashree is just a table/view name
create view tejashree as select name,id from record;
select * from tejashree;

-- update views
update tejashree set name ="SANTHOSH" where name="sandy";
select * from tejashree;

delete from tejashree where name="yaana";
select * from record;

-- union and unionall
create table student(id int, name varchar(100),mobilenumber bigint,age int);
insert into student values(1,"vaishu",9750779363,21),(2,"santhosh",9361811440,22),(3,"surya",9514420051,20),(4,"kumar",9489256675,23);


create table teacher(id int,name varchar(100),gender char(1),age int);
insert into teacher values(101,"jayanthi",'F',40),(102,"jothi",'F',33),(103,"shobika",'F',40),(104,"sundharamoorthi",'M',45);

select age from student union select age from teacher;
-- union will give only unique values

select age from student union all select age from teacher;

use sla;
create table placement (placement_id int, student_name varchar(100), course varchar(50),passout_year int, recruiter_id int);
insert into placement values(101, 'vaishu', 'cse', 2025,1),(102, 'surya', 'ece', 2025, 2),(103, 'santhosh', 'it', 2025,3),(104, 'shobika', 'aiml', 2025,4);
select * from placement;
create view stu as select student_name, course from placement;
select * from stu;

create table recruiters (
    recruiter_id int,
    company_name varchar(100),
    industry varchar(50),
    location varchar(100)
);

insert into recruiters values
(1, 'tcs', 'it services', 'mumbai'),
(2, 'infosys', 'it services', 'bangalore'),
(3, 'amazon', 'e-commerce', 'hyderabad');

insert into recruiters values
(1, 'tcs', 'it services', 'mumbai'),
(2, 'infosys', 'it services', 'bangalore'),
(3, 'amazon', 'e-commerce', 'hyderabad');



create table students (id int,name varchar(900),gender char(1),age int);


insert into students values
(1, 'vaishnavi', 'f', 21),
(2, 'arun', 'm', 22),
(3, 'santhosh', 'm', 23);

create table teachers (
    id int,
    name varchar(50),
    gender char(1),
    age int
);

insert into teachers values
(1, 'ananya', 'f', 20),
(2, 'rahul', 'm', 24),
(3, 'meera', 'f', 22);

select age from students union select age from teachers;
select age from students union all select age from teachers;
select age from students union select age from teachers where age > 21;







