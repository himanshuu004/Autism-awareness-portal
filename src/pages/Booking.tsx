import React, { useState } from 'react';

interface TimeSlot {
  id: string;
  time: string;
  isAvailable: boolean;
  bookedBy?: string;
}

const Booking: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    childName: '',
    childAge: '',
    notes: ''
  });

  // Generate time slots for a day (9 AM to 5 PM, 45-minute slots)
  const generateTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const startHour = 9;
    const endHour = 17;
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minutes = 0; minutes < 60; minutes += 45) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        const endTime = minutes === 45 ? 
          `${(hour + 1).toString().padStart(2, '0')}:00` : 
          `${hour.toString().padStart(2, '0')}:${(minutes + 45).toString().padStart(2, '0')}`;
        
        // Simulate some booked slots for demonstration
        const isBooked = Math.random() < 0.3; // 30% chance of being booked
        const bookedBy = isBooked ? `Parent ${Math.floor(Math.random() * 10) + 1}` : undefined;
        
        slots.push({
          id: `${hour}-${minutes}`,
          time: `${timeString} - ${endTime}`,
          isAvailable: !isBooked,
          bookedBy
        });
      }
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleSlotSelect = (slotId: string) => {
    const slot = timeSlots.find(s => s.id === slotId);
    if (slot && slot.isAvailable) {
      setSelectedSlot(slotId);
      setShowBookingForm(true);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log('Booking submitted:', { selectedSlot, formData });
    alert('Appointment booked successfully! We will contact you to confirm.');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      childName: '',
      childAge: '',
      notes: ''
    });
    setSelectedSlot(null);
    setShowBookingForm(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="py-16">
        <div className="container">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book an Appointment
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule a consultation or therapy session with our experienced speech therapists
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Date Selection and Time Slots */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Date & Time</h2>
              
              {/* Date Picker */}
              <div className="mb-6">
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Choose a date
                </label>
                <input
                  type="date"
                  id="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Selected: {formatDate(selectedDate)}
                </p>
              </div>

              {/* Time Slots Grid */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Time Slots (45 minutes each)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => handleSlotSelect(slot.id)}
                      disabled={!slot.isAvailable}
                      className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                        slot.isAvailable
                          ? selectedSlot === slot.id
                            ? 'bg-primary-600 text-white'
                            : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="text-center">
                        <div>{slot.time}</div>
                        {!slot.isAvailable && (
                          <div className="text-xs mt-1">Booked by {slot.bookedBy}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Booking Instructions</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Each session is 45 minutes long</li>
                <li>• Please arrive 10 minutes early for your appointment</li>
                <li>• If you need to cancel, please call us at least 24 hours in advance</li>
                <li>• First-time patients will have a 15-minute consultation before the session</li>
              </ul>
            </div>
          </div>

          {/* Booking Form Sidebar */}
          <div className="lg:col-span-1">
            {showBookingForm ? (
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Complete Your Booking</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Selected slot: {timeSlots.find(s => s.id === selectedSlot)?.time}
                </p>
                
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="childName" className="block text-sm font-medium text-gray-700 mb-1">
                      Child's Name *
                    </label>
                    <input
                      type="text"
                      id="childName"
                      name="childName"
                      value={formData.childName}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="childAge" className="block text-sm font-medium text-gray-700 mb-1">
                      Child's Age *
                    </label>
                    <select
                      id="childAge"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    >
                      <option value="">Select age</option>
                      <option value="0-2">0-2 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="6-8">6-8 years</option>
                      <option value="9-12">9-12 years</option>
                      <option value="13+">13+ years</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleFormChange}
                      placeholder="Any specific concerns or goals for this session..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                  >
                    Confirm Booking
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setShowBookingForm(false);
                      setSelectedSlot(null);
                    }}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Book</h2>
                <ol className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                    Select your preferred date
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                    Choose an available time slot
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                    Fill out the booking form
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
                    Confirm your appointment
                  </li>
                </ol>
                
                <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                  <h3 className="font-semibold text-primary-900 mb-2">Need Help?</h3>
                  <p className="text-sm text-primary-800 mb-2">
                    Call us at (555) 123-4567 or email info@prishafoundation.org
                  </p>
                  <p className="text-xs text-primary-700">
                    We're here to help you find the perfect appointment time.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
