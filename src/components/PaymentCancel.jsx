
import React from 'react'
import { useNavigate } from 'react-router-dom'

const PaymentCancel = () => {

    const navigate = useNavigate()

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

            <div className="bg-white shadow-lg rounded-2xl p-8 md:p-12 text-center max-w-md w-full">

                <img
                    src="https://assets-v2.lottiefiles.com/a/6a1f0bce-1178-11ee-a807-ebab7337127e/5rsPIZBogk.gif"
                    alt="Payment Cancelled"
                    className="w-32 h-32 mx-auto mb-4 object-contain"
                />

                <h1 className="text-3xl font-bold text-gray-800 mb-3">
                    Payment Cancelled!
                </h1>

                <p className="text-gray-500 leading-relaxed mb-8">
                    Your payment was cancelled. No amount has been charged.
                    You can try again whenever you're ready.
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition duration-300"
                >
                    Back to Home
                </button>

                <p className="text-sm text-gray-400 mt-5">
                    Thank you for visiting!
                </p>

            </div>
        </div>
    )
}

export default PaymentCancel
