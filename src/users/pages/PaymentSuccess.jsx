import React, { useEffect } from "react";
import { toast } from "react-toastify";

function PaymentSuccess() {
  useEffect(() => {
    toast.success("Payment Successful!");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-amber-100 p-8 rounded-lg shadow-md text-center">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUcPFW6rDRx5p1yqh3jph7W_j6obvgzMBVvA&s" 
          alt="Success" 
          className="mx-auto w-20 h-20 mb-4" 
        />
        <h2 className="text-2xl font-bold my-2">Payment Successful🎉</h2>
        <p>Thank you for your purchase😊!</p>
      </div>
    </div>
  );
}

export default PaymentSuccess;
