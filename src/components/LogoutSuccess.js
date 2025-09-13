import React from "react";
import { Link } from "react-router-dom";

function LogoutSuccess() {
  return (
    <div className="min-h-screen bg-[#fcf5ea] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 animate-scale-in border border-gray-100 text-center">
          {/* Header */}
          <div>
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent mb-2">
              The Interview Stack
            </h1>
            <h2 className="text-3xl font-extrabold text-green-600 mb-2">
              Successfully Logged Out
            </h2>
            <p className="text-gray-600">
              You have been securely logged out of your account.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Link to="/" className="block">
              <button className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Return to Home
              </button>
            </Link>
            
            <Link to="/login" className="block">
              <button className="w-full py-3 px-4 bg-white text-orange-600 font-semibold rounded-xl border-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200">
                Log in again
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogoutSuccess;
