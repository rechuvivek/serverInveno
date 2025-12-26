import pool from "../../config/db.js";

const createDebitEntryTable = async()=>{
    const queryText = `
    create sequence if not exists debit_seq start 1;
    
    create table if not exists debitEntry(
        id int default nextval('debit_seq'),
        debit_id text generated always as ('DR' || id) STORED,
        created_at timestamp default now(),
        item_name varchar(100) not null,
        quantity decimal(10,2) not null,
        price decimal(10,2) not null,
        total decimal(10,2) generated always as (quantity*price) stored,
        user_id int not null,
        constraint fk_debitEntry_users foreign key (user_id) references users(user_id)
    )`

    try{
        pool.query(queryText);
        console.log("Debit Entry table created if not exists");
    }
    catch(error){
        console.log("Error creating table:",error);
    }
};

export default createDebitEntryTable