create database student;
use student;
create table st_record(id bigint, name varchar(30),gender char(1));
insert into st_record values(45,'vaishu','F'),(43,'santhosh','M'),(48,'jothi','F'),(50,'kumar','M');
select * from st_record;

alter table st_record add email_id varchar(300);
select * from st_record;

SET SQL_SAFE_UPDATES = 0;
update st_record set email_id ='vaishu@gmail.com' where id=45;
select * from st_record;
update st_record set email_id ='jothi08@gmail.com' where id=48;
use student;
select * from st_record;

-- delete
delete from st_record where name='kumar';
select * from st_record;
-- truncate will remove all date but the structure of the table will appear
select * from st_recod order by id;


