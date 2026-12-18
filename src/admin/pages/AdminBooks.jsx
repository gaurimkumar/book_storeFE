
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  HiTrash,
  HiBookOpen,
  HiMail,
  HiUser,
  HiCurrencyRupee,
} from "react-icons/hi";
import { getAllBooks, deleteBook } from "../../services/AllApi";
import AdminSidebar from "../components/AdminSidebar";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      let response = await getAllBooks("");

      if (response.status === 200) {
        setBooks(response.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      let response = await deleteBook(id);

      if (response.status === 200) {
        setBooks((prevBooks) =>
          prevBooks.filter((book) => book._id !== id)
        );

        toast.success("Book deleted successfully");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete book");
    }
  };

  return (
  <>
  <div className="flex min-h-screen bg-[#F5F7F5]">

    {/* Sidebar */}
    <div className="sticky top-0 h-screen shrink-0">
      <AdminSidebar />
    </div>

    {/* Main Content */}
    <div className="flex-1 min-w-0">
      <div className="min-h-screen p-5 md:p-8">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-9">
            <div>
              <p className="text-xs tracking-[3px] text-[#26745B] font-bold mb-2">
                BOOKSTORE MANAGEMENT
              </p>
              <h1 className="text-3xl font-bold text-gray-900">
                Manage Books
              </h1>
              <p className="text-gray-500 mt-2">
                View and manage all books listed in your bookstore.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm">
              <p className="text-sm text-gray-500">Total Books</p>
              <h2 className="text-3xl font-bold text-[#26745B]">
                {books.length}
              </h2>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex justify-center items-center py-32">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-[#26745B] rounded-full animate-spin"></div>
            </div>
          ) : books.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 py-20 text-center">
              <HiBookOpen className="text-6xl text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-700">
                No Books Available
              </h2>
              <p className="text-gray-500 mt-2">
                There are no books listed in your bookstore yet.
              </p>
            </div>
          ) : (

            /* Book Cards */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {books.map((book) => (
                <div
                  key={book._id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-60 bg-gradient-to-br from-[#EAF2ED] to-[#F5F7F5] flex items-center justify-center p-5">
                    <img
                      src={book.imgURL}
                      alt={book.title}
                      className="h-full max-w-full object-contain drop-shadow-lg transition-transform duration-300 hover:scale-105"
                    />

                    <div className="absolute top-4 right-4">
                      {book.buyerMail ? (
                        <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                          Sold
                        </span>
                      ) : (
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                          Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <h2 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1">
                      {book.title}
                    </h2>

                    <p className="text-sm text-gray-500 mb-4">
                      By {book.author}
                    </p>

                    {/* Seller */}
                    <div className="bg-[#F5F8F6] rounded-xl p-3 mb-4">
                      <div className="flex items-center gap-2 text-[#26745B] mb-1">
                        <HiUser size={16} />
                        <span className="text-xs font-semibold uppercase tracking-wide">
                          Seller Details
                        </span>
                      </div>

                      <div className="flex items-start gap-2 text-gray-600">
                        <HiMail size={16} className="mt-0.5 shrink-0" />
                        <p className="text-xs break-all">
                          {book.sellerMail || "Not available"}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">
                          Book Price
                        </p>
                        <div className="flex items-center gap-2">
                          <HiCurrencyRupee className="text-[#26745B]" size={20} />
                          <span className="text-xl font-bold text-[#26745B]">
                            {book.discountedPrice || book.price}
                          </span>
                        </div>
                      </div>

                      {book.discountedPrice > 0 &&
                        book.discountedPrice < book.price && (
                          <span className="text-sm text-gray-400 line-through">
                            ₹{book.price}
                          </span>
                        )}
                    </div>

                    {/* Delete */}
                    {
                        !book.buyerMail && (
                            <button
                      onClick={() => handleDelete(book._id)}
                      className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-100 hover:border-red-600 font-semibold py-3 rounded-xl transition-all duration-300"
                    >
                      <HiTrash size={18} />
                      Delete Book
                    </button>
                        )
                    }
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
  </>
);
};

export default AdminBooks;
