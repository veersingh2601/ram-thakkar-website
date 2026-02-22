import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { services } from '../constants';
import { Service } from '../types';

const ServiceSelectItem: React.FC<{ service: Service; isSelected: boolean; onSelect: () => void; }> = ({ service, isSelected, onSelect }) => {
    return (
        <div onClick={onSelect} className={`cursor-pointer group relative flex flex-col p-4 rounded-2xl border-2 border-b-[4px] transition-all active:translate-y-[2px] active:border-b-2 ${isSelected ? 'border-green-500 bg-green-50 shadow-sm' : 'border-gray-200 bg-white hover:border-green-400 hover:shadow-md'}`}>
            <div className="absolute top-3 right-3">
                {isSelected ? (
                    <span className="material-symbols-outlined text-green-500">check_circle</span>
                ) : (
                    <span className="material-symbols-outlined text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">radio_button_unchecked</span>
                )}
            </div>
            <div className="size-8 rounded-lg bg-white flex items-center justify-center text-green-500 mb-3 shadow-sm border border-gray-200">
                <span className="material-symbols-outlined text-sm">{service.icon}</span>
            </div>
            <h4 className="font-bold text-gray-900 text-sm mb-1">{service.title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">{service.description.split(' ').slice(0, 8).join(' ')}...</p>
        </div>
    );
};

const Calendar: React.FC<{ selectedDate: Date; onDateSelect: (date: Date) => void; }> = ({ selectedDate, onDateSelect }) => {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 15);
    maxDate.setHours(23, 59, 59, 999);

    const days = Array.from({ length: firstDayOfMonth }, (_, i) => <span key={`empty-${i}`}></span>);
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dayOfWeek = date.getDay();
        
        const isSelected = selectedDate.toDateString() === date.toDateString();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const isPastOrToday = date <= new Date(today.setHours(23, 59, 59, 999)); 
        const isBeyondMax = date > maxDate;

        const isDisabled = isWeekend || isPastOrToday || isBeyondMax;

        days.push(
            <button 
                key={day} 
                onClick={() => !isDisabled && onDateSelect(date)} 
                disabled={isDisabled}
                className={`p-2 rounded-full text-sm font-bold transition-all ${
                    isSelected ? 'bg-green-500 text-white shadow-md border-b-[3px] border-green-700 active:translate-y-[2px] active:border-b-[1px]' : 
                    isDisabled ? 'text-gray-400 bg-gray-50 cursor-not-allowed border-2 border-transparent' : 
                    'bg-white border-2 border-b-[3px] border-gray-100 hover:border-green-400 text-gray-700 active:translate-y-[2px] active:border-b-[1px]'
                }`}
            >
                {day}
            </button>
        );
    }
    
    return (
        <div className="p-4 sm:p-6 flex-1 border-b sm:border-b-0 sm:border-r border-gray-200 flex flex-col justify-between bg-white">
            <div>
                <div className="flex justify-between items-center mb-6">
                    <button onClick={() => setCurrentMonth(prev => prev - 1)} className="p-1 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                    <span className="font-bold text-gray-900">{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                    <button onClick={() => setCurrentMonth(prev => prev + 1)} className="p-1 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
                </div>
                <div className="grid grid-cols-7 mb-4 text-center text-xs font-bold text-gray-400">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center">
                    {days}
                </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs font-medium text-gray-400 flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">info</span>
                    Bookings open 1 to 15 days in advance.
                </p>
            </div>
        </div>
    );
};

const TimeSlots: React.FC<{ selectedTime: string; onTimeSelect: (time: string) => void; availableSlots: string[]; isLoading: boolean }> = ({ selectedTime, onTimeSelect, availableSlots, isLoading }) => {
    return (
        <div className="p-4 sm:p-6 bg-gray-50/50 w-full sm:w-56 flex flex-col gap-3 overflow-y-auto max-h-[500px]">
            <h4 className="text-sm font-bold text-gray-900 mb-2">Available Slots</h4>
            
            {isLoading ? (
                <p className="text-sm font-bold text-gray-400 text-center py-4 animate-pulse">Checking calendar...</p>
            ) : availableSlots.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-8 opacity-70">
                    <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">event_busy</span>
                    <p className="text-sm text-gray-500 font-bold">No slots available.</p>
                </div>
            ) : (
                availableSlots.map(time => (
                    <button 
                        key={time} 
                        onClick={() => onTimeSelect(time)} 
                        className={`w-full py-3 px-4 rounded-full border-2 border-b-[4px] text-sm font-bold transition-all active:translate-y-[2px] active:border-b-2 ${selectedTime === time ? 'bg-green-50 border-green-500 text-green-600 shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:border-green-400 hover:text-green-500 hover:shadow-sm'}`}
                    >
                        {time}
                    </button>
                ))
            )}
        </div>
    );
};

const BookingPage: React.FC = () => {
    const [selectedServices, setSelectedServices] = useState<Service[]>([]);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', notes: '' });
    
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [isLoadingSlots, setIsLoadingSlots] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState<{meetLink: string} | null>(null);

    const location = useLocation();

    useEffect(() => {
        const fetchSlots = async () => {
            setIsLoadingSlots(true);
            setSelectedTime('');
            try {
                const offset = selectedDate.getTimezoneOffset();
                const dateStr = new Date(selectedDate.getTime() - (offset*60*1000)).toISOString().split('T')[0];

                const response = await fetch('https://ram-thakkar-backend.onrender.com/api/available-slots', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ date: dateStr })
                });
                
                const data = await response.json();
                if (data.availableSlots) {
                    setAvailableSlots(data.availableSlots);
                }
            } catch (error) {
                console.error("Error fetching slots", error);
            } finally {
                setIsLoadingSlots(false);
            }
        };

        fetchSlots();
    }, [selectedDate]);

    useEffect(() => {
        if (location.state?.selectedServiceTitle) {
            const serviceToSelect = services.find(s => s.title === location.state.selectedServiceTitle);
            if (serviceToSelect) setSelectedServices([serviceToSelect]);
        }
    }, [location.state]);

    const toggleService = (service: Service) => {
        setSelectedServices(prev =>
            prev.find(s => s.title === service.title)
                ? prev.filter(s => s.title !== service.title)
                : [...prev, service]
        );
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBookingSubmit = async () => {
        if (selectedServices.length === 0 || !selectedTime || !formData.name || !formData.email) {
            alert("Please select a service, date, time, and fill in your details.");
            return;
        }

        setIsBooking(true);
        const offset = selectedDate.getTimezoneOffset();
        const dateStr = new Date(selectedDate.getTime() - (offset*60*1000)).toISOString().split('T')[0];

        const bookingPayload = {
            services: selectedServices.map(s => s.title),
            date: dateStr,
            time: selectedTime,
            userDetails: formData
        };

        try {
            const response = await fetch('https://ram-thakkar-backend.onrender.com/api/book-meeting', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingPayload)
            });
            
            const data = await response.json();
            if (data.success) {
                setBookingSuccess({ meetLink: data.meetLink });
            } else {
                alert("Failed to book: " + data.error);
            }
        } catch (error) {
            console.error("Booking error", error);
            alert("An error occurred while booking. Make sure the backend is running.");
        } finally {
            setIsBooking(false);
        }
    };

    if (bookingSuccess) {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center py-20 px-4">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-8 max-w-lg w-full text-center flex flex-col items-center">
                    <div className="size-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <span className="material-symbols-outlined text-4xl">check_circle</span>
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Meeting Confirmed!</h2>
                    <p className="text-gray-500 mb-8 font-medium">
                        Thank you, {formData.name.split(' ')[0]}. A calendar invite has been sent to <strong>{formData.email}</strong>.
                    </p>
                    <div className="bg-gray-50 w-full p-5 rounded-2xl border border-gray-200 flex flex-col gap-4 text-left mb-8 shadow-sm">
                        <div className="flex items-center gap-3 text-gray-700">
                            <span className="material-symbols-outlined text-green-600 bg-green-100 p-2 rounded-full">calendar_today</span>
                            <span className="font-bold text-gray-900">{selectedDate.toDateString()} at {selectedTime}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-700">
                            <span className="material-symbols-outlined text-blue-600 bg-blue-100 p-2 rounded-full">videocam</span>
                            <a href={bookingSuccess.meetLink} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:text-blue-700 hover:underline break-all">
                                {bookingSuccess.meetLink}
                            </a>
                        </div>
                    </div>
                    <button onClick={() => window.location.reload()} className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-black transition-all active:scale-95 shadow-md w-full">
                        Book Another Consultation
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-100 min-h-screen pb-20">
            <main className="flex justify-center py-8 lg:py-12 px-4 lg:px-10">
                <div className="w-full max-w-[1280px] flex flex-col gap-8">
                    
                    <div className="flex flex-col gap-2 mb-2">
                        <h1 className="text-gray-900 text-3xl lg:text-4xl font-black leading-tight tracking-tight">Book Your Consultation</h1>
                        <p className="text-gray-500 text-base lg:text-lg font-medium">Configure your service package and schedule a meeting with our experts.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Box 1 */}
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 flex flex-col h-full max-h-[500px]">
                             <h3 className="text-xl font-black text-gray-900 mb-6 shrink-0">1. Select Services</h3>
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto pr-2 pb-2">
                                {services.map(s => (
                                    <ServiceSelectItem 
                                        key={s.title} 
                                        service={s} 
                                        isSelected={!!selectedServices.find(ss => ss.title === s.title)}
                                        onSelect={() => toggleService(s)}
                                    />
                                ))}
                             </div>
                        </div>

                        {/* Box 2 */}
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-full max-h-[500px]">
                             <div className="p-6 bg-white border-b border-gray-100 shrink-0">
                                <h3 className="text-xl font-black text-gray-900">2. Schedule Discovery Call</h3>
                                <p className="text-sm font-medium text-gray-500 mt-1 flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[16px]">videocam</span> 15 min Video Consultation (Google Meet)
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row flex-1 overflow-hidden bg-white">
                                <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
                                <TimeSlots 
                                    selectedTime={selectedTime} 
                                    onTimeSelect={setSelectedTime} 
                                    availableSlots={availableSlots} 
                                    isLoading={isLoadingSlots} 
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Box 3 */}
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 lg:p-8 flex flex-col">
                            <h3 className="text-xl font-black text-gray-900 mb-6">3. Your Details</h3>
                            <div className="flex flex-col gap-4 flex-1">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="name" placeholder="Full Name *" required value={formData.name} onChange={handleInputChange} className="p-4 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:ring-4 focus:ring-green-50 focus:outline-none font-medium text-gray-900 placeholder-gray-400 bg-gray-50/50 transition-all" />
                                    <input type="email" name="email" placeholder="Email Address *" required value={formData.email} onChange={handleInputChange} className="p-4 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:ring-4 focus:ring-green-50 focus:outline-none font-medium text-gray-900 placeholder-gray-400 bg-gray-50/50 transition-all" />
                                </div>
                                <textarea name="notes" placeholder="Additional Notes or Questions (Optional)" rows={5} value={formData.notes} onChange={handleInputChange} className="p-4 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:ring-4 focus:ring-green-50 focus:outline-none font-medium resize-none text-gray-900 placeholder-gray-400 bg-gray-50/50 flex-1 transition-all"></textarea>
                            </div>
                        </div>

                        {/* Box 4 */}
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 lg:p-8 flex flex-col">
                            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4 shrink-0">
                                <h3 className="text-xl font-black text-gray-900">Live Summary</h3>
                                {selectedServices.length > 0 && <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-black rounded-full uppercase tracking-wide">{selectedServices.length} Selected</span>}
                            </div>
                            
                            <div className="space-y-4 mb-6 flex-1 overflow-y-auto pr-2">
                               {selectedServices.length > 0 ? selectedServices.map(s => (
                                   <div key={s.title} className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                       <div className="flex items-center gap-3">
                                            <div className="size-8 rounded-lg bg-white shadow-sm border border-gray-200 flex items-center justify-center text-green-500">
                                                <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
                                            </div>
                                           <p className="font-bold text-gray-900 text-sm">{s.title}</p>
                                       </div>
                                       <button onClick={() => toggleService(s)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                                           <span className="material-symbols-outlined text-sm">close</span>
                                       </button>
                                   </div>
                               )) : <div className="h-full flex flex-col items-center justify-center text-center opacity-60"><span className="material-symbols-outlined text-4xl text-gray-300 mb-2">inventory_2</span><p className="text-sm font-bold text-gray-400">Select services to see a summary.</p></div>}
                            </div>

                            {selectedTime && (
                                <div className="bg-green-50 border border-green-100 p-5 rounded-2xl flex flex-col gap-3 shrink-0 mb-6">
                                    <div className="flex items-center gap-3 text-sm text-green-900 font-bold">
                                        <span className="material-symbols-outlined text-green-600 bg-white shadow-sm p-1.5 rounded-full text-[16px]">calendar_today</span>
                                        <span>{selectedDate.toDateString()} at {selectedTime}</span>
                                    </div>
                                </div>
                            )}

                            <button 
                                onClick={handleBookingSubmit}
                                disabled={!selectedTime || selectedServices.length === 0 || isBooking}
                                className={`w-full py-5 rounded-full font-black text-lg transition-all shrink-0 flex justify-center items-center gap-2 border-b-[4px] active:border-b-0 active:translate-y-[4px] ${selectedTime && selectedServices.length > 0 && !isBooking ? 'bg-green-500 border-green-700 hover:bg-green-400 text-white shadow-lg shadow-green-200/50' : 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed'}`}
                            >
                                {isBooking ? (
                                    <>
                                        <span className="material-symbols-outlined animate-spin">autorenew</span> Booking...
                                    </>
                                ) : "Schedule Meeting"}
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default BookingPage;