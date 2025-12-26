import pool from "../../config/db.js";

const createCustomerCreditView = async () => {
  const queryText = `
    create or replace view customer_credit_view as
    select
        s.user_id,
        u.username,
        extract(year from s.created_at)  as year,
        extract(month from s.created_at) as month,
        sum(s.total) as total_credit
    from sales s
    join users u
        on s.user_id = u.user_id
    group by
        s.user_id,
        u.username,
        extract(year from s.created_at),
        extract(month from s.created_at);
    `;

    try{
        await pool.query(queryText);
        console.log("customer credit view has been created");
    }
    catch(error){
        console.log(`error creating or replacing the view`,error);
    }
};

export default createCustomerCreditView
