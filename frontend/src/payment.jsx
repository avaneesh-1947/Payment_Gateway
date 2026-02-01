import axios from 'axios';
const baseUrl= import.meta.env.VITE_BASE_URL;
const razorpayKeyId= import.meta.env.VITE_RAZORPAY_KEY_ID;
function PaymentGateway(){
    const paynow = async()=>{
       
              const {data:order} = await axios.post(`${baseUrl}/api/payment/create-order`,{
                amount:5000
              });
            //   console.log(data);
            const options = {
                key:razorpayKeyId,
                amount:order.amount,
                currency:order.currency,
                name:"Avaneesh",
                description:"Test Transaction",
                order_id:order.id,
                handler:async function(response){
                 const verifydata=  await axios.post(`${baseUrl}/api/payment/verify-payment`,{
                       response
                    });
                    if(verifydata.data.success){
                        alert("Payment Successful");
                    }
                    else{
                        alert("Payment Failed");
                    }
                },
            };
            const rzp1 = new Razorpay(options);
            rzp1.open();
    };
    return (
        <>
        <h1>Payment Gateway Integration for testing</h1>
        <button onClick={paynow}>Pay Now</button>
        </>
    )
}

export default PaymentGateway;