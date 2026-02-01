import axios from "axios";
const baseUrl = import.meta.env.VITE_BASE_URL;
const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
function PaymentGateway() {
  const paynow = async () => {
    const { data: order } = await axios.post(
      `${baseUrl}/api/payment/create-order`,
      {
        amount: 5000,
      },
    );
    //   console.log(data);
    const options = {
      key: razorpayKeyId,
      amount: order.amount,
      currency: order.currency,
      name: "Avaneesh",
      description: "Test Transaction",
      order_id: order.id,
      handler: async function (response) {
        const verifydata = await axios.post(
          `${baseUrl}/api/payment/verify`, response
          
        );
        if (verifydata.data.success) {
          alert("Payment Successful");
        } else {
          alert("Payment Failed");
        }
      },
    };
    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };
  return (
    <>
      <h1
        style={{
          textAlign: "center",
          marginTop: "40px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Click on Pay Now to make payment
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
        }}
      >
        <button
          onClick={paynow}
          style={{
            padding: "14px 32px",
            fontSize: "16px",
            backgroundColor: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#4338ca")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
        >
          Pay Now
        </button>
      </div>
    </>
  );
}

export default PaymentGateway;
