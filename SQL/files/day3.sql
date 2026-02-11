use student;
create table place_depart(id int not null,std_name varchar(20)unique,course_detail varchar(300));
insert into place_depart values(100,"vaishu","mern"),(101,"santhosh","mern"),(102,"surya","python"),(103,"shobika","java"),(104,"sundaramoorthi","php"),(105,"kumar","java"),(106,"jothi","php"),(107,"jayanthi","mern");
-- insert into place_depart values(null,"teja","aws");-- error 
insert into place_depart values(110,null,"ds");
select * from place_depart;
select*from place_depart order by std_name;

-- constraint is a column level constraint it will restrict the row values according to its types of constraints 
-- not null constraint:
-- will accept the duplicate but will not accept the null values
-- unique constraint:
-- unique constraint will not allow duplicate but accepts the null values
-- check constraint:
-- it ensures that the condition getting satisfied.

create table car(carname varchar(100),price int check(price>=500000));
insert into car values("audi",550000);
insert into car values("ilo",499999); -- error below 500000
insert into car values("benz",600000),("bmw",699999),("mustang",5959595);
select * from car;

-- default constraints: sets a value for a column is no value is provided upon insertion.
create table car1(carname varchar(10),price int,location varchar(100) default "chennai");
insert into car1 values("audi",550000,default);
-- insert into car1 values("ilo",499999); -- error below 500000
insert into car1 values("benz",600000,default);
insert into car1 values("bmw",699999,"banglore");
select * from car1;
delete from car1 where location="bangalore";

create table price_table(id int,name varchar(20),city varchar(20),primary key(id));
insert into price_table values(1,"vaishu","chennai");
insert into price_table values(2,"surya","Bangalore");
insert into price_table values(3,"santhosh","coimbatore");
insert into price_table values(4,"shobika","ooty");
insert into price_table values(5,"sundharamoorthi","kerala");
insert into price_table values(6,"jayanthi","kerala");
insert into price_table values(7,"kumar","goa");
insert into price_table values(8,"jothi","goa");
select * from price_table;
select * from price_table order by city;


create table fore_table(fid int,fname varchar(20),foreign key(fid) references price_table(id));
insert into fore_table  values(1,"vaishu");
insert into fore_table  values(2,"vaishu");
insert into fore_table  values(3,"vaishu");
insert into fore_table  values(4,"vaishu");
insert into fore_table  values(5,"vaishu");
insert into fore_table  values(6,"vaishu");
insert into fore_table  values(7,"vaishu");
insert into fore_table  values(8,"vaishu");
insert into fore_table  values(9,"vaishu");
select fid,fname from fore_table where fid=4;
select * from fore_table;

create table age_table(name varchar(20),age int check(age>=18));
insert into age_table values("vaishu",21);
insert into age_table values("santhosh",25);
insert into age_table values("shobika",15);
insert into age_table values("surya",20);
select*from age_table;

create table add_location(name varchar(20),age int check(age>=18),location varchar(20) default"chennai");
insert into add_location values("vaishu",21,default);
insert into add_location values("santhosh",25,default);
insert into add_location values("shobika",21,"bangalore");
insert into add_location values("surya",20,"coimbatore");
select * from add_location;

