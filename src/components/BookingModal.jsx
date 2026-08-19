import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, ArrowLeft, Check, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingModal({ isOpen, onClose, initialService, initialStylist }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || null);
  const [selectedStylist, setSelectedStylist] = useState(initialStylist || 'First Available Master Stylist');
  const [selectedDate, setSelectedDate] = useState('2026-08-25');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    phone: '',
    curlType: 'Type 3C Curls',
    notes: ''
  });

  if (!isOpen) return null;

  const servicesList = [
    { name: 'Aesthera Signature Dry Curl Sculpt', price: '$165', time: '90 min', category: 'Cuts' },
    { name: 'DevaCut Precision Transformation', price: '$180', time: '105 min', category: 'Cuts' },
    { name: 'Rëzo Curl Cut & Volume Bounce', price: '$195', time: '120 min', category: 'Cuts' },
    { name: 'Royal Organic Steam & Scalp Detox', price: '$110', time: '60 min', category: 'Treatments' },
    { name: 'Hand-Painted Pintura Curl Highlights', price: '$240', time: '150 min', category: 'Color' },
    { name: 'Aesthera Bridal & Crown Updo', price: '$210', time: '90 min', category: 'Events' },
  ];

  const stylistsList = [
    { name: 'Elena Vance', title: 'Master Curl Specialist & Founder', exp: '12 yrs exp', specialty: 'DevaCut & Pintura' },
    { name: 'Marcus Cole', title: 'Coil & Texture Architect', exp: '9 yrs exp', specialty: 'Rëzo Cut & 4C Coils' },
    { name: 'Chloe Sterling', title: 'Wave & Curl Artisan', exp: '7 yrs exp', specialty: 'Scalp Steam Detox & Waves' },
    { name: 'First Available Master Stylist', title: 'Matches your requested time slot', exp: 'Certified Team', specialty: 'All Texture Types' }
  ];

  const timeSlots = ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM'];

  const handleNextStep = () => {
    if (step === 4) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#5A1C22', '#E5B8BC', '#D89BA2', '#ffffff']
      });
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FBF0ED] border border-[#5A1C22]/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto text-[#5A1C22]">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#5A1C22] text-[#FBF0ED]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-[#5A1C22] font-semibold uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Aesthera Appointment Scheduler</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22]">
            {step === 1 && "Select Your Curl Service"}
            {step === 2 && "Choose Your Master Stylist"}
            {step === 3 && "Select Date & Time Slot"}
            {step === 4 && "Client Curl Diagnostic"}
            {step === 5 && "Appointment Confirmed!"}
          </h2>

          {step <= 4 && (
            <div className="flex items-center justify-between mt-4 gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    s <= step ? 'bg-[#5A1C22]' : 'bg-[#E8D2CC]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* STEP 1: Select Service */}
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-xs text-[#5A1C22]/80 mb-2 font-light">Select the ritual you would like to reserve:</p>
            {servicesList.map((svc, i) => (
              <div
                key={i}
                onClick={() => setSelectedService(svc)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedService?.name === svc.name
                    ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-lg font-semibold'
                    : 'bg-white hover:bg-[#F5E5E1] border-[#E8D2CC] text-[#5A1C22]'
                }`}
              >
                <div>
                  <div className="font-serif text-base font-bold">{svc.name}</div>
                  <div className={`text-xs ${selectedService?.name === svc.name ? 'text-[#FBF0ED]/80' : 'text-[#5A1C22]/70'}`}>
                    {svc.category} • {svc.time}
                  </div>
                </div>
                <div className="font-serif text-lg font-bold">{svc.price}</div>
              </div>
            ))}
          </div>
        )}

        {/* STEP 2: Select Stylist */}
        {step === 2 && (
          <div className="space-y-3">
            <p className="text-xs text-[#5A1C22]/80 mb-2 font-light">Select your preferred master curl artist:</p>
            {stylistsList.map((st, i) => (
              <div
                key={i}
                onClick={() => setSelectedStylist(st.name)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedStylist === st.name
                    ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-lg font-semibold'
                    : 'bg-white hover:bg-[#F5E5E1] border-[#E8D2CC] text-[#5A1C22]'
                }`}
              >
                <div>
                  <div className="font-serif text-base font-bold">{st.name}</div>
                  <div className={`text-xs ${selectedStylist === st.name ? 'text-[#FBF0ED]/80' : 'text-[#5A1C22]/70'}`}>
                    {st.title} • <span className="underline">{st.specialty}</span>
                  </div>
                </div>
                {selectedStylist === st.name && <Check className="w-5 h-5 text-[#FBF0ED]" />}
              </div>
            ))}
          </div>
        )}

        {/* STEP 3: Date & Time Picker */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label className="text-xs text-[#5A1C22] font-semibold uppercase tracking-wider block mb-2">
                Preferred Date:
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-2xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-[#5A1C22] font-semibold uppercase tracking-wider block mb-2">
                Available Time Slot:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-xl text-xs font-semibold border transition-all ${
                      selectedTime === time
                        ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-md'
                        : 'bg-white text-[#5A1C22] border-[#E8D2CC] hover:bg-[#F5E5E1]'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Client Info */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#5A1C22]/80 block mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Maya Lin"
                  value={clientInfo.name}
                  onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-xl text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-[#5A1C22]/80 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={clientInfo.phone}
                  onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                  className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-xl text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-[#5A1C22]/80 block mb-1">Email Address *</label>
              <input
                type="email"
                placeholder="maya@example.com"
                value={clientInfo.email}
                onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-[#5A1C22]/80 block mb-1">Estimated Curl Pattern</label>
              <select
                value={clientInfo.curlType}
                onChange={(e) => setClientInfo({ ...clientInfo, curlType: e.target.value })}
                className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3.5 rounded-xl text-sm outline-none"
              >
                <option>Type 2A - 2C Loose S-Waves</option>
                <option>Type 3A - 3C Springy Ringlets</option>
                <option>Type 4A - 4C Dense Coils</option>
                <option>Not Sure - Need Stylist Diagnostic</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-[#5A1C22]/80 block mb-1">Curl History & Notes</label>
              <textarea
                rows={2}
                placeholder="Any past heat damage, color treatments, or specific goals?"
                value={clientInfo.notes}
                onChange={(e) => setClientInfo({ ...clientInfo, notes: e.target.value })}
                className="w-full bg-white border border-[#E8D2CC] focus:border-[#5A1C22] text-[#5A1C22] p-3 rounded-xl text-xs outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 5: Instant Confirmation Summary */}
        {step === 5 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#5A1C22] text-[#FBF0ED] flex items-center justify-center mx-auto mb-4 shadow-xl animate-bounce">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="font-serif text-3xl font-bold text-[#5A1C22] mb-2">
              Your Curls Are Scheduled!
            </h3>

            <p className="text-xs text-[#5A1C22]/80 max-w-md mx-auto mb-6">
              A confirmation email and SMS reminder have been dispatched. We look forward to welcoming you to the Aesthera Studio.
            </p>

            <div className="bg-white p-6 rounded-2xl border border-[#E8D2CC] text-left space-y-3 max-w-md mx-auto mb-6 shadow-xl">
              <div className="flex justify-between text-xs border-b border-[#E8D2CC] pb-2">
                <span className="text-[#5A1C22]/70">Confirmation Code:</span>
                <span className="font-mono text-[#5A1C22] font-bold">#AES-2026-9482</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#5A1C22]/70">Service:</span>
                <span className="text-[#5A1C22] font-semibold">{selectedService?.name || 'Aesthera Dry Sculpt'}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#5A1C22]/70">Stylist:</span>
                <span className="text-[#5A1C22] font-semibold">{selectedStylist}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#5A1C22]/70">Date & Time:</span>
                <span className="text-[#5A1C22] font-semibold">{selectedDate} at {selectedTime}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Done & Return to Salon Site
            </button>
          </div>
        )}

        {step <= 4 && (
          <div className="mt-8 pt-4 border-t border-[#E8D2CC] flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={handlePrevStep}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E8D2CC] text-[#5A1C22] text-xs font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : <div />}

            <button
              onClick={handleNextStep}
              disabled={step === 1 && !selectedService}
              className="flex items-center gap-2 px-7 py-3 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs tracking-wide shadow-lg disabled:opacity-50 hover:bg-[#401317]"
            >
              <span>{step === 4 ? 'Confirm & Book Appointment' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
