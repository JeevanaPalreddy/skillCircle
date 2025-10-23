import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { servicesAPI, bookingsAPI } from '../services/api';
import BookingForm from '../components/BookingForm';
import { StarIcon, MapPinIcon, UserIcon, CalendarIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

const ServiceDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [service, setService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const response = await servicesAPI.getById(id);
      setService(response.data);
    } catch (error) {
      console.error('Error fetching service:', error);
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBooking = async (bookingData) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setIsBooking(true);
    try {
      const bookingPayload = {
        serviceId: service._id,
        customerId: user._id,
        providerId: service.provider._id,
        preferredDate: bookingData.preferredDate,
        preferredTime: bookingData.preferredTime,
        message: bookingData.message,
        specialRequirements: bookingData.specialRequirements,
        totalPrice: service.price,
        status: 'pending'
      };

      await bookingsAPI.create(bookingPayload);
      setBookingSuccess(true);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarIcon key="half" className="h-5 w-5 text-yellow-400 opacity-50" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <StarIcon key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
      );
    }

    return stars;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Service not found</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-500 text-white px-6 py-2 rounded-md hover:bg-primary-600 transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Service Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Service Image */}
              <div className="h-64 md:h-96 bg-gray-200">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <span className="text-2xl">No Image Available</span>
                  </div>
                )}
              </div>

              {/* Service Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h1 className="text-3xl font-bold text-gray-900">{service.title}</h1>
                  <div className="text-3xl font-bold text-primary-600">
                    ${service.price}
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center">
                    {renderStars(service.rating || 0)}
                    <span className="ml-2 text-sm text-gray-600">
                      ({service.reviewCount || 0} reviews)
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPinIcon className="h-5 w-5 mr-1" />
                    {service.location || 'Remote'}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <CalendarIcon className="h-5 w-5 mr-1" />
                    {service.category}
                  </div>
                </div>

                <div className="prose max-w-none">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{service.description}</p>
                </div>

                {service.features && service.features.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">What's Included</h3>
                    <ul className="list-disc list-inside space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="text-gray-700">{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Provider Info & Booking */}
          <div className="space-y-6">
            {/* Provider Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Provider</h3>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-8 w-8 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {service.provider?.name || 'Unknown Provider'}
                  </h4>
                  <p className="text-gray-600">Service Provider</p>
                  <div className="flex items-center mt-1">
                    {renderStars(service.provider?.rating || 0)}
                    <span className="ml-2 text-sm text-gray-600">
                      ({service.provider?.reviewCount || 0} reviews)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            {bookingSuccess ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="text-green-600 mb-2">
                  <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-green-900 mb-2">
                  Booking Request Sent!
                </h3>
                <p className="text-green-700 mb-4">
                  Your booking request has been sent to the provider. They will contact you soon.
                </p>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors duration-200"
                >
                  View My Bookings
                </button>
              </div>
            ) : (
              <BookingForm
                service={service}
                onSubmit={handleBooking}
                isLoading={isBooking}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
