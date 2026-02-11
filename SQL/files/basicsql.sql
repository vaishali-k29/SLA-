-- how this query all build with the help of commands
-- DDL,DML,DCL,TCL
-- Data definition language
-- create,alter,truncate,drop,rename
-- data manipulation language
-- insert,update,delete
-- data control language
-- select
-- transaction control language
-- commit,rollback,savepoint

-- what is database?
-- every data stored in an data format inside the database

-- ascii values
-- american standard code for information and interchange

create database sla;
use sla;
create table placements(roll_num int,name varchar(255),course varchar(225));
insert into placements values(101,"santhosh","python"),(102,"vaishu","python"),(103,"shobi","java"),(104,"rose","java"),(105,"lotus","php");
select * from placements;
