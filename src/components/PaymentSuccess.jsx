import React from "react";
import { useNavigate } from "react-router-dom";
import { HiCheckCircle } from "react-icons/hi";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 md:p-12 text-center max-w-md w-full">
        <img
          src="https://media1.tenor.com/m/AWKzZ19awFYAAAAC/checkmark-transparent.gif"
          alt="Success"
          className="w-32 h-32 mx-auto mb-4 object-contain"
        />

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-500 leading-relaxed mb-8">
          Your payment has been completed successfully. Thank you for shopping
          with us!
        </p>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Continue Shopping
        </button>

        <p className="text-sm text-gray-400 mt-5">Happy Reading!</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
