
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  HiUsers,
  HiMail,
  HiIdentification,
  HiBookOpen,
  HiShoppingBag,
  HiTrash,
} from "react-icons/hi";

import {
  getAllUsers,
  getAllBooks,
  deleteUser,
} from "../../services/AllApi";
import AdminSidebar from "../components/AdminSidebar";


const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users and books
  const fetchData = async () => {
    try {
      let [userResponse, bookResponse] = await Promise.all([
        getAllUsers(),
        getAllBooks(""),
      ]);

      if (userResponse.status === 200) {
        setUsers(userResponse.data);
      }

      if (bookResponse.status === 200) {
        setBooks(bookResponse.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Count uploaded books
  const getUploadedBooks = (email) => {
    return books.filter((book) => book.sellerMail === email).length;
  };

  // Count purchased books
  const getPurchasedBooks = (email) => {
    return books.filter((book) => book.buyerMail === email).length;
  };

  // Delete user
  const handleDelete = async (id) => {
    try {
      let response = await deleteUser(id);

      if (response.status === 200) {
        setUsers((prevUsers) =>
          prevUsers.filter((user) => user._id !== id)
        );

        toast.success("User deleted successfully");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete user");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F4F6F5]">

      {/* Sidebar */}
      <div className="sticky top-0 h-screen shrink-0">
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-[#26745B] mb-2">
              BOOKSTORE MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Manage Users
            </h1>

            <p className="text-gray-500 mt-2">
              View and manage all registered bookstore users.
            </p>
          </div>

          {/* Total Users */}
          <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-[#E5F1EB] p-3 rounded-xl">
                <HiUsers className="text-2xl text-[#26745B]" />
              </div>

              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <h2 className="text-2xl font-bold text-gray-800">
                  {users.length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-[#26745B] rounded-full animate-spin"></div>
          </div>
        ) : users.length === 0 ? (

          /* Empty State */
          <div className="bg-white rounded-2xl border border-gray-200 py-20 text-center">
            <HiUsers className="text-6xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-gray-700">
              No Users Found
            </h2>

            <p className="text-gray-500 mt-2">
              No users have registered yet.
            </p>
          </div>

        ) : (

          /* User Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {users.map((user) => (

              <div
                key={user._id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >

                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#E3EEE7] to-[#F1F5F2] p-5 border-b border-gray-100">

                  <div className="flex items-center gap-4">

                    {/* User Initial */}
                    <div className="w-14 h-14 rounded-2xl bg-[#C8DED0] flex items-center justify-center text-xl font-bold text-[#26745B] shadow-sm">
                      {user.userName
                        ? user.userName.charAt(0).toUpperCase()
                        : "U"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-bold text-gray-800 truncate">
                        {user.userName || "Unknown User"}
                      </h2>

                      <span className="inline-block mt-1 text-xs font-semibold bg-white text-[#26745B] border border-[#D5E7DA] px-3 py-1 rounded-full">
                        {user.userType || "User"}
                      </span>
                    </div>

                  </div>
                </div>

                {/* User Details */}
                <div className="p-5">

                  <div className="space-y-4">

                    {/* Email */}
                    <div className="flex items-start gap-3">
                      <div className="bg-[#EEF3F0] p-2 rounded-lg">
                        <HiMail className="text-lg text-[#26745B]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 font-semibold mb-1">
                          EMAIL ADDRESS
                        </p>

                        <p className="text-sm text-gray-700 break-all">
                          {user.email || "Not available"}
                        </p>
                      </div>
                    </div>

                    {/* User ID */}
                    <div className="flex items-start gap-3">
                      <div className="bg-[#EEF3F0] p-2 rounded-lg">
                        <HiIdentification className="text-lg text-[#26745B]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 font-semibold mb-1">
                          USER ID
                        </p>

                        <p className="text-xs text-gray-600 break-all">
                          {user._id}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-100 my-5"></div>

                  {/* Book Activity */}
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    Book Activity
                  </p>

                  <div className="grid grid-cols-2 gap-3">

                    {/* Uploaded */}
                    <div className="bg-[#EEF5F0] rounded-xl p-3 border border-[#E0ECE3]">
                      <div className="flex items-center gap-2 mb-2">
                        <HiBookOpen className="text-[#26745B] text-lg" />
                        <span className="text-xs text-gray-600">
                          Uploaded
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#26745B]">
                        {getUploadedBooks(user.email)}
                      </h3>
                    </div>

                    {/* Purchased */}
                    <div className="bg-[#EEF1F6] rounded-xl p-3 border border-[#E1E6EE]">
                      <div className="flex items-center gap-2 mb-2">
                        <HiShoppingBag className="text-[#536987] text-lg" />
                        <span className="text-xs text-gray-600">
                          Purchased
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#536987]">
                        {getPurchasedBooks(user.email)}
                      </h3>
                    </div>

                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="w-full mt-5 flex items-center justify-center gap-2 bg-[#FFF1F0] text-[#D64545] border border-[#F6D5D2] hover:bg-[#D64545] hover:text-white hover:border-[#D64545] font-semibold py-3 rounded-xl transition-all duration-300"
                  >
                    <HiTrash size={19} />
                    Delete User
                  </button>

                </div>
              </div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminUsers;
