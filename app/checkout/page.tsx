'use client';

import React, { useEffect, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';
import Image from 'next/image';

const INDONESIA_CITIES = [
  'Danurejan, Yogyakarta, DI Yogyakarta',
  'Tegalrejo, Yogyakarta, DI Yogyakarta',
  'Jetis, Yogyakarta, DI Yogyakarta',
  'Pakualaman, Yogyakarta, DI Yogyakarta',
  'Gondomanan, Yogyakarta, DI Yogyakarta',
  'Kraton, Yogyakarta, DI Yogyakarta',
  'Wirobrajan, Yogyakarta, DI Yogyakarta',
  'Gedong Tengen, Yogyakarta, DI Yogyakarta',
  'Umbulharjo, Yogyakarta, DI Yogyakarta',
  'Gondokusuman, Yogyakarta, DI Yogyakarta',
  'Kotagede, Yogyakarta, DI Yogyakarta',
  'Mergangsan, Yogyakarta, DI Yogyakarta',
  'Mantrijeron, Yogyakarta, DI Yogyakarta',
  'Ngampilan, Yogyakarta, DI Yogyakarta',
  'Gedong Tengen, Yogyakarta, DI Yogyakarta',
  'Gamping, Sleman, DI Yogyakarta',
  'Godean, Sleman, DI Yogyakarta',
  'Mlati, Sleman, DI Yogyakarta',
  'Depok, Sleman, DI Yogyakarta',
  'Berbah, Sleman, DI Yogyakarta',
  'Prambanan, Sleman, DI Yogyakarta',
  'Kalasan, Sleman, DI Yogyakarta',
  'Ngemplak, Sleman, DI Yogyakarta',
  'Ngaglik, Sleman, DI Yogyakarta',
  'Sleman, Sleman, DI Yogyakarta',
  'Tempel, Sleman, DI Yogyakarta',
  'Turi, Sleman, DI Yogyakarta',
  'Pakem, Sleman, DI Yogyakarta',
  'Cangkringan, Sleman, DI Yogyakarta',
  'Minggir, Sleman, DI Yogyakarta',
  'Moyudan, Sleman, DI Yogyakarta',
  'Seyegan, Sleman, DI Yogyakarta',
  'Bandung - Cicendo, Kota Bandung, Jawa Barat',
  'Bandung - Coblong, Kota Bandung, Jawa Barat',
  'Bandung - Buah Batu, Kota Bandung, Jawa Barat',
  'Bojongsoang, Kabupaten Bandung, Jawa Barat',
  'Cimahi Selatan, Kota Cimahi, Jawa Barat',
  'Tambun Selatan, Bekasi, Jawa Barat',
  'Bekasi Barat, Kota Bekasi, Jawa Barat',
  'Bekasi Timur, Kota Bekasi, Jawa Barat',
  'Cilincing, Jakarta Utara, DKI Jakarta',
  'Penjaringan, Jakarta Utara, DKI Jakarta',
  'Kelapa Gading, Jakarta Utara, DKI Jakarta',
  'Cengkareng, Jakarta Barat, DKI Jakarta',
  'Tambora, Jakarta Barat, DKI Jakarta',
  'Gambir, Jakarta Pusat, DKI Jakarta',
  'Menteng, Jakarta Pusat, DKI Jakarta',
  'Kebayoran Baru, Jakarta Selatan, DKI Jakarta',
  'Tebet, Jakarta Selatan, DKI Jakarta',
  'Setia Budi, Jakarta Selatan, DKI Jakarta',
  'Jatinegara, Jakarta Timur, DKI Jakarta',
  'Pasar Rebo, Jakarta Timur, DKI Jakarta',
  'Purwakarta, Purwakarta, Jawa Barat',
  'Plered, Purwakarta, Jawa Barat',
  'Jatiluhur, Purwakarta, Jawa Barat',
  'Babakan Cikao, Purwakarta, Jawa Barat',
  'Tegaldlimo, Banyuwangi, Jawa Timur',
  'Genteng, Banyuwangi, Jawa Timur',
  'Surabaya Pusat, Kota Surabaya, Jawa Timur',
  'Wonokromo, Kota Surabaya, Jawa Timur',
  'Gubeng, Kota Surabaya, Jawa Timur',
  'Klojen, Kota Malang, Jawa Timur',
  'Lowokwaru, Kota Malang, Jawa Timur',
  'Blimbing, Kota Malang, Jawa Timur',
  'Medan Baru, Kota Medan, Sumatera Utara',
  'Medan Kota, Kota Medan, Sumatera Utara',
  'Makassar, Kota Makassar, Sulawesi Selatan',
  'Rappocini, Kota Makassar, Sulawesi Selatan',
  'Mariso, Kota Makassar, Sulawesi Selatan',
  'Denpasar Barat, Kota Denpasar, Bali',
  'Denpasar Selatan, Kota Denpasar, Bali',
  'Kuta, Badung, Bali',
  'Ubud, Gianyar, Bali',
];

type ModalType =
  | 'shipment'
  | 'payment'
  | 'voucher'
  | 'address'
  | 'addAddress'
  | 'message'
  | null;

type Address = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  selected: boolean;
};

export default function CheckoutPage() {
  const { items, getTotalPrice, getTotalItems } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // Shipment state
  const [selectedShipment, setSelectedShipment] = useState<'jne' | 'sap'>(
    'jne',
  );
  const [confirmedShipment, setConfirmedShipment] = useState<{
    label: string;
    price: number;
    days: string;
  }>({
    label: 'JNE',
    price: 65000,
    days: 'Trucking (5 - 6 days)',
  });

  // Payment state
  const [selectedPayment, setSelectedPayment] = useState<string>('qris');
  const [confirmedPayment, setConfirmedPayment] = useState<string>('QRIS');

  // Voucher state
  const [voucherCode, setVoucherCode] = useState('');

  // Delivery message state
  const [deliveryMessage, setDeliveryMessage] = useState('');
  const [draftMessage, setDraftMessage] = useState('');

  // Dropship state
  const [isDropship, setIsDropship] = useState(false);
  const [dropshipperName, setDropshipperName] = useState('');
  const [dropshipperPhone, setDropshipperPhone] = useState('');
  const [isOthersShipmentOpen, setIsOthersShipmentOpen] = useState(false);

  // Address state
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      name: 'Mohamad Dwi Rezky Desyafa',
      phone: '081383040350',
      email: 'rezkydesyafa@gmail.com',
      address:
        'KP. WARUNG KANDANG, RT/RW .018/004, Kel/Desa SINDANGSARI, Kecamatan PLERED, kabupaten PURWAKARTA 41162',
      city: 'Sleman, Godean, Indonesia',
      selected: true,
    },
  ]);
  const [addressSearch, setAddressSearch] = useState('');

  // New address form
  const [newAddress, setNewAddress] = useState({
    email: 'rezkydesyafa@gmail.com',
    name: '',
    phone: '',
    country: 'Indonesia',
    subdistrict: '',
    detail: '',
  });
  const [cityFocused, setCityFocused] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  if (!mounted) {
    return <div className='min-h-screen bg-white' />;
  }

  const selectedAddress = addresses.find((a) => a.selected) || addresses[0];

  const subtotal = getTotalPrice();
  const shipping = confirmedShipment.price;
  const insurance = 2500;
  const total = subtotal + shipping + insurance;
  const totalItemCount = getTotalItems();

  function handleSelectAddress(id: string) {
    setAddresses((prev) => prev.map((a) => ({ ...a, selected: a.id === id })));
  }

  function handleSaveNewAddress() {
    if (!newAddress.name || !newAddress.phone || !newAddress.detail) return;
    const next: Address = {
      id: String(Date.now()),
      name: newAddress.name,
      phone: newAddress.phone,
      email: newAddress.email,
      address: newAddress.detail,
      city: newAddress.subdistrict || newAddress.country,
      selected: false,
    };
    setAddresses((prev) => [...prev, next]);
    setNewAddress({
      email: 'rezkydesyafa@gmail.com',
      name: '',
      phone: '',
      country: 'Indonesia',
      subdistrict: '',
      detail: '',
    });
    setActiveModal('address');
  }

  function handleRemoveAddress(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  const shipmentOptions = [
    {
      id: 'jne',
      logo: 'JNE',
      name: 'JNE',
      service: 'Trucking (5 - 6 days)',
      price: 65000,
      badge: 'Cheapest',
      insurance: true,
    },
    {
      id: 'sap',
      logo: 'SAP',
      name: 'SAP Express',
      service: 'ONE DAY SERVICE (1 - 2 days)',
      price: 156000,
      badge: 'Fastest',
      insurance: false,
    },
  ];

  const paymentOptions = [
    { id: 'qris', label: 'QRIS', type: 'logo-qris' },
    { id: 'ovo', label: 'OVO', type: 'logo-ovo' },
    { id: 'va', label: 'Virtual Account', type: 'text' },
    { id: 'alfamart', label: 'Alfamart', type: 'logo-alfa' },
    { id: 'akulaku', label: 'Akulaku', type: 'text' },
    { id: 'card', label: 'Credit/Debit Card', type: 'text' },
  ];

  function handleConfirmShipment() {
    const opt = shipmentOptions.find((o) => o.id === selectedShipment)!;
    setConfirmedShipment({
      label: opt.name,
      price: opt.price,
      days: opt.service,
    });
    setActiveModal(null);
  }

  function handleConfirmPayment() {
    const opt = paymentOptions.find((o) => o.id === selectedPayment)!;
    setConfirmedPayment(opt.label.toUpperCase());
    setActiveModal(null);
  }

  return (
    <div className='min-h-screen bg-white text-black font-sans'>
      {/* Backdrop */}
      {activeModal && (
        <div
          className='fixed inset-0 bg-black/40 z-40 backdrop-blur-[2px]'
          onClick={() => setActiveModal(null)}
        />
      )}

      {/* ───── ADDRESS LIST MODAL ───── */}
      {activeModal === 'address' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[540px] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]'>
            {/* Header */}
            <div className='flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100'>
              <h2 className='text-[16px] font-bold tracking-wide'>
                Select Delivery Information
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                className='text-gray-400 hover:text-black transition-colors'
              >
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            {/* Search + Add New */}
            <div className='px-4 py-4 flex gap-2 border-b border-gray-100'>
              <div className='flex-1 flex items-center border border-gray-200 rounded-xl px-4 py-3 gap-2'>
                <input
                  type='text'
                  placeholder='Enter name or phone number...'
                  value={addressSearch}
                  onChange={(e) => setAddressSearch(e.target.value)}
                  className='flex-1 text-[12px] font-medium outline-none placeholder:text-gray-400'
                />
                <svg
                  className='w-[18px] h-[18px] text-gray-400 shrink-0'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                  />
                </svg>
              </div>
              <button
                onClick={() => setActiveModal('addAddress')}
                className='bg-[#1dad52] hover:bg-[#189645] text-white font-bold text-[11px] px-4 rounded-xl transition-colors shrink-0 tracking-wide'
              >
                Add New
              </button>
            </div>

            {/* Address List */}
            <div className='overflow-y-auto px-4 py-4 flex flex-col gap-3'>
              {addresses
                .filter(
                  (a) =>
                    !addressSearch ||
                    a.name
                      .toLowerCase()
                      .includes(addressSearch.toLowerCase()) ||
                    a.phone.includes(addressSearch),
                )
                .map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => handleSelectAddress(addr.id)}
                    className={`border rounded-xl p-4 cursor-pointer transition-all ${
                      addr.selected
                        ? 'border-[#1dad52] bg-green-50/40'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className='flex items-start justify-between mb-1'>
                      <h3 className='font-bold text-[13px] tracking-wide'>
                        {addr.name}
                      </h3>
                      {addr.selected && (
                        <svg
                          className='w-5 h-5 text-[#1dad52] shrink-0'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2.5}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      )}
                    </div>
                    <p className='text-[11px] text-gray-500 font-medium mb-[6px]'>
                      {addr.phone}
                      {addr.email && <span> · {addr.email}</span>}
                    </p>
                    {/* Pinpoint */}
                    <p className='text-[11px] text-[#e8552a] font-bold flex items-center gap-1 mb-[6px]'>
                      <svg
                        className='w-[13px] h-[13px]'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                        />
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                        />
                      </svg>
                      Pinpoint Not Set
                    </p>
                    <p className='text-[12px] text-gray-700 font-medium leading-[1.6] mb-[6px]'>
                      {addr.address}
                    </p>
                    <p className='text-[11px] text-gray-400 font-medium mb-3'>
                      {addr.city}
                    </p>
                    <div className='flex justify-end gap-4'>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveAddress(addr.id);
                        }}
                        className='text-[11px] text-gray-400 font-bold hover:text-red-500 transition-colors'
                      >
                        Remove
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className='text-[11px] text-[#1dad52] font-bold hover:text-[#189645] transition-colors'
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* ───── ADD NEW ADDRESS MODAL ───── */}
      {activeModal === 'addAddress' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[540px] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]'>
            {/* Header */}
            <div className='flex items-center px-6 pt-6 pb-4 border-b border-gray-100'>
              <button
                onClick={() => setActiveModal('address')}
                className='text-gray-500 hover:text-black mr-3 transition-colors'
              >
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2.5}
                    d='M10 19l-7-7m0 0l7-7m-7 7h18'
                  />
                </svg>
              </button>
              <h2 className='flex-1 text-center text-[16px] font-bold tracking-wide pr-8'>
                Add New Address
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                className='text-gray-400 hover:text-black transition-colors'
              >
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            {/* Form */}
            <div className='overflow-y-auto px-6 py-5 flex flex-col gap-4'>
              {/* Email */}
              <div className='border border-gray-200 rounded-xl px-4 pt-3 pb-3'>
                <label className='block text-[10px] text-gray-400 font-bold tracking-wide mb-1'>
                  Email Address (Optional)
                </label>
                <input
                  type='email'
                  value={newAddress.email}
                  onChange={(e) =>
                    setNewAddress((p) => ({ ...p, email: e.target.value }))
                  }
                  className='w-full text-[13px] font-medium outline-none text-gray-800'
                />
              </div>
              <p className='-mt-2 text-[10px] text-gray-400 font-medium px-1'>
                We will send your order detail to your email
              </p>

              {/* Name */}
              <div className='border border-gray-200 rounded-xl px-4 pt-3 pb-3'>
                <label className='block text-[10px] text-gray-400 font-bold tracking-wide mb-1'>
                  Recipient Full Name
                </label>
                <input
                  type='text'
                  value={newAddress.name}
                  onChange={(e) =>
                    setNewAddress((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder='e.g. Budi Santoso'
                  className='w-full text-[13px] font-medium outline-none text-gray-800 placeholder:text-gray-300'
                />
              </div>

              {/* Phone */}
              <div className='border border-gray-200 rounded-xl px-4 pt-3 pb-3'>
                <label className='block text-[10px] text-gray-400 font-bold tracking-wide mb-1'>
                  Recipient Phone Number
                </label>
                <input
                  type='tel'
                  value={newAddress.phone}
                  onChange={(e) =>
                    setNewAddress((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder='+62...'
                  className='w-full text-[13px] font-medium outline-none text-gray-800 placeholder:text-gray-300'
                />
              </div>

              {/* Country */}
              <div className='border border-gray-200 rounded-xl px-4 pt-3 pb-3 flex items-center justify-between'>
                <div className='flex-1'>
                  <label className='block text-[10px] text-gray-400 font-bold tracking-wide mb-1'>
                    Country
                  </label>
                  <select
                    value={newAddress.country}
                    onChange={(e) =>
                      setNewAddress((p) => ({ ...p, country: e.target.value }))
                    }
                    className='w-full text-[13px] font-medium outline-none bg-transparent text-gray-800'
                  >
                    <option value='Indonesia'>Indonesia</option>
                    <option value='Malaysia'>Malaysia</option>
                    <option value='Singapore'>Singapore</option>
                  </select>
                </div>
                <svg
                  className='w-4 h-4 text-gray-400 shrink-0 ml-2'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 9l-7 7-7-7'
                  />
                </svg>
              </div>

              {/* Sub-district with autocomplete */}
              <div className='relative'>
                <div
                  className={`border rounded-xl px-4 py-3 flex items-center gap-2 transition-colors ${
                    cityFocused ? 'border-[#1dad52]' : 'border-gray-200'
                  }`}
                >
                  <div className='flex flex-col flex-1'>
                    {newAddress.subdistrict && (
                      <span className='text-[9px] text-gray-400 font-bold tracking-wide uppercase mb-[2px]'>
                        Sub-district, District, City
                      </span>
                    )}
                    <input
                      type='text'
                      placeholder='Sub-district, District, City'
                      value={newAddress.subdistrict}
                      onFocus={() => setCityFocused(true)}
                      onBlur={() =>
                        setTimeout(() => setCityFocused(false), 150)
                      }
                      onChange={(e) =>
                        setNewAddress((p) => ({
                          ...p,
                          subdistrict: e.target.value,
                        }))
                      }
                      className='w-full text-[13px] font-medium outline-none text-gray-800 placeholder:text-gray-300 bg-transparent'
                    />
                  </div>
                  <svg
                    className='w-[18px] h-[18px] text-gray-400 shrink-0'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
                    />
                  </svg>
                </div>

                {/* Suggestion Dropdown */}
                {cityFocused &&
                  newAddress.subdistrict.trim().length > 0 &&
                  (() => {
                    const filtered = INDONESIA_CITIES.filter((c) =>
                      c
                        .toLowerCase()
                        .includes(newAddress.subdistrict.toLowerCase()),
                    ).slice(0, 20);
                    if (filtered.length === 0) return null;
                    return (
                      <div className='absolute left-0 right-0 top-[calc(100%+4px)] bg-white border border-gray-200 rounded-xl shadow-lg z-[60] max-h-[240px] overflow-y-auto'>
                        {filtered.map((city) => (
                          <button
                            key={city}
                            type='button'
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setNewAddress((p) => ({
                                ...p,
                                subdistrict: city,
                              }));
                              setCityFocused(false);
                            }}
                            className='w-full text-left px-4 py-[12px] text-[12px] font-medium text-gray-700 hover:bg-[#f0faf5] border-b border-gray-50 last:border-0 transition-colors'
                          >
                            {city}
                          </button>
                        ))}
                      </div>
                    );
                  })()}
              </div>

              {/* Address Detail */}
              <div className='border border-gray-200 rounded-xl px-4 pt-3 pb-2 relative'>
                <label className='block text-[10px] text-gray-400 font-bold tracking-wide mb-1'>
                  Address Details
                </label>
                <textarea
                  value={newAddress.detail}
                  onChange={(e) =>
                    setNewAddress((p) => ({ ...p, detail: e.target.value }))
                  }
                  rows={4}
                  maxLength={250}
                  className='w-full text-[13px] font-medium outline-none text-gray-800 resize-none'
                />
                <p className='text-right text-[10px] text-gray-400 font-medium mt-1'>
                  {newAddress.detail.length} / 250
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className='px-6 pb-6 pt-3 border-t border-gray-100 flex gap-3'>
              <button
                onClick={() => setActiveModal('address')}
                className='flex-1 border border-[#1dad52] text-[#1dad52] font-bold py-4 rounded-xl transition-colors text-[13px] tracking-wide hover:bg-green-50'
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNewAddress}
                disabled={
                  !newAddress.name || !newAddress.phone || !newAddress.detail
                }
                className='flex-1 bg-[#1dad52] hover:bg-[#189645] disabled:bg-green-200 text-white font-bold py-4 rounded-xl transition-colors text-[13px] tracking-wide'
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───── SHIPMENT MODAL ───── */}
      {activeModal === 'shipment' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[420px] rounded-[18px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]'>
            {/* Header */}
            <div className='flex items-center px-5 pt-5 pb-3 border-b border-gray-100 shrink-0'>
              <button
                onClick={() => setActiveModal(null)}
                className='text-[#1dad52] font-bold text-[12px] flex items-center gap-1 mr-4 hover:opacity-70 transition-opacity'
              >
                <svg
                  className='w-[14px] h-[14px]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2.5}
                    d='M15 19l-7-7 7-7'
                  />
                </svg>
                Back
              </button>
              <h2 className='text-[14px] font-bold tracking-wide'>
                Shipment Method
              </h2>
            </div>

            {/* Scrollable Body */}
            <div className='px-5 py-4 overflow-y-auto no-scrollbar'>
              {shipmentOptions.map((opt) => (
                <div
                  key={opt.id}
                  className='mb-3 pb-3 border-b border-gray-100 last:border-0'
                >
                  <label className='flex items-start gap-3 cursor-pointer group'>
                    <div className='mt-[2px]'>
                      <div
                        className={`w-[16px] h-[16px] rounded-full border-[1.5px] flex items-center justify-center transition-colors ${
                          selectedShipment === opt.id
                            ? 'border-[#1dad52]'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedShipment === opt.id && (
                          <div className='w-[8px] h-[8px] rounded-full bg-[#1dad52]' />
                        )}
                      </div>
                    </div>
                    <div
                      className='flex flex-1 items-start justify-between gap-3'
                      onClick={() =>
                        setSelectedShipment(opt.id as 'jne' | 'sap')
                      }
                    >
                      <div>
                        <div className='flex items-center gap-2 mb-[2px]'>
                          <span
                            className={`font-black italic tracking-tighter text-[14px] ${
                              opt.id === 'jne'
                                ? 'text-[#003180]'
                                : 'text-orange-500'
                            }`}
                          >
                            {opt.logo}
                          </span>
                          <span className='text-[12px] font-bold'>
                            {opt.name}
                          </span>
                        </div>
                        <p className='text-[10px] text-gray-500 font-medium mb-1.5'>
                          {opt.service}
                        </p>
                        <span className='text-[9px] font-bold bg-gray-100 text-gray-700 px-1.5 py-[2px] rounded-sm'>
                          {opt.badge}
                        </span>
                      </div>
                      <span className='text-[11px] font-bold shrink-0'>
                        Rp {opt.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </label>

                  {opt.id === 'jne' && selectedShipment === 'jne' && (
                    <div className='mt-2.5 ml-[28px] flex items-start gap-2'>
                      <div className='w-[13px] h-[13px] bg-[#1dad52] rounded-sm flex items-center justify-center shrink-0 mt-[1px]'>
                        <svg
                          className='w-[8px] h-[8px] text-white'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={3}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <div>
                        <p className='text-[10px] font-bold'>
                          Shipping insurance required{' '}
                          <span className='text-[#1dad52] font-bold'>
                            +Rp 2,500
                          </span>
                        </p>
                        <p className='text-[9.5px] text-gray-500 font-medium mt-[1px] leading-tight'>
                          Without insurance, loss refunds are limited to 10x
                          shipping fee.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Others Expandable Section */}
              <div className='mt-2'>
                <button
                  onClick={() => setIsOthersShipmentOpen(!isOthersShipmentOpen)}
                  className='w-full flex items-center justify-between py-2 text-left hover:text-gray-600 transition-colors'
                >
                  <span className='text-[12px] font-bold'>Others</span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOthersShipmentOpen ? 'rotate-180' : ''}`}
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 9l-7 7-7-7'
                    />
                  </svg>
                </button>
                
                {isOthersShipmentOpen && (
                  <div className='mt-1 flex flex-col gap-3 pb-2 animate-in slide-in-from-top-2 fade-in duration-200'>
                    {/* Simulated Other Options */}
                    {[
                      { id: 'sicepat', name: 'SiCepat', service: 'REG (2 - 3 days)', price: 45000 },
                      { id: 'jnt', name: 'J&T Express', service: 'EZ (2 - 4 days)', price: 48000 },
                      { id: 'anteraja', name: 'AnterAja', service: 'Regular (2 - 3 days)', price: 42000 },
                    ].map(opt => (
                      <label key={opt.id} className='flex items-start gap-3 cursor-pointer group pt-2 border-t border-gray-50'>
                        <div className='mt-[2px]'>
                          <div className='w-[16px] h-[16px] rounded-full border-[1.5px] flex items-center justify-center border-gray-200 bg-gray-50' />
                        </div>
                        <div className='flex flex-1 items-start justify-between gap-3 opacity-60'>
                          <div>
                            <div className='flex items-center gap-2 mb-[2px]'>
                              <span className='text-[12px] font-bold text-gray-700'>
                                {opt.name}
                              </span>
                            </div>
                            <p className='text-[10px] text-gray-500 font-medium'>
                              {opt.service}
                            </p>
                          </div>
                          <span className='text-[11px] font-bold shrink-0 text-gray-400'>
                            Rp {opt.price.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </label>
                    ))}
                    <p className='text-[9px] text-red-500 font-bold mt-2 text-center bg-red-50 py-1.5 rounded-md'>These couriers are currently unavailable for your selected area</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className='px-5 pb-5 pt-3 border-t border-gray-100 shrink-0 bg-white'>
              <button
                onClick={handleConfirmShipment}
                className={`w-full font-bold py-3 rounded-xl transition-colors text-[12px] tracking-wide ${
                  selectedShipment
                    ? 'bg-[#1dad52] hover:bg-[#189645] text-white'
                    : 'bg-green-100 text-green-300 cursor-not-allowed'
                }`}
                disabled={!selectedShipment}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───── PAYMENT MODAL ───── */}
      {activeModal === 'payment' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[420px] rounded-[18px] shadow-2xl overflow-hidden'>
            {/* Header */}
            <div className='flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100'>
              <h2 className='text-[14px] font-bold tracking-wide'>
                Payment Method
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                className='text-gray-400 hover:text-black transition-colors'
              >
                <svg
                  className='w-[18px] h-[18px]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            <div className='px-5 py-4'>
              <div className='grid grid-cols-2 gap-3'>
                {paymentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedPayment(opt.id)}
                    className={`border rounded-xl p-3 flex items-center justify-center min-h-[60px] transition-all ${
                      selectedPayment === opt.id
                        ? 'border-[#1dad52] bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {opt.type === 'logo-qris' && (
                      <span className='font-black tracking-tighter text-[14px] leading-none text-gray-800'>
                        QRIS
                      </span>
                    )}
                    {opt.type === 'logo-ovo' && (
                      <span className='font-black tracking-tighter text-[16px] text-purple-600'>
                        OVO
                      </span>
                    )}
                    {opt.type === 'logo-alfa' && (
                      <div className='text-center'>
                        <span className='font-black text-[12px]'>
                          <span className='text-red-500'>Alfa</span>
                          <span className='text-blue-600'>mart</span>
                        </span>
                      </div>
                    )}
                    {opt.type === 'text' && (
                      <span className='text-[11px] font-bold text-gray-700 text-center leading-tight'>
                        {opt.label}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className='px-5 pb-5 pt-2 border-t border-gray-100'>
              <button
                onClick={handleConfirmPayment}
                className={`w-full font-bold py-3 rounded-xl transition-colors text-[12px] tracking-wide ${
                  selectedPayment
                    ? 'bg-[#1dad52] hover:bg-[#189645] text-white'
                    : 'bg-green-100 text-green-300 cursor-not-allowed'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───── VOUCHER MODAL ───── */}
      {activeModal === 'voucher' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[420px] rounded-[18px] shadow-2xl overflow-hidden'>
            {/* Header */}
            <div className='flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100'>
              <h2 className='text-[14px] font-bold tracking-wide'>Vouchers</h2>
              <button
                onClick={() => setActiveModal(null)}
                className='text-gray-400 hover:text-black transition-colors'
              >
                <svg
                  className='w-[18px] h-[18px]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            <div className='px-5 py-4'>
              {/* Voucher Input */}
              <div className='flex gap-2 mb-6'>
                <input
                  type='text'
                  placeholder='Voucher Code'
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  className='flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-[12px] font-medium outline-none focus:border-[#1dad52] transition-colors placeholder:text-gray-400'
                />
                <button
                  className={`px-5 py-2.5 rounded-xl text-[12px] font-bold transition-colors ${
                    voucherCode.trim()
                      ? 'bg-[#1dad52] text-white hover:bg-[#189645]'
                      : 'bg-green-100 text-green-300 cursor-not-allowed'
                  }`}
                  disabled={!voucherCode.trim()}
                >
                  Apply
                </button>
              </div>

              {/* Empty State */}
              <p className='text-center text-[12px] text-gray-400 font-medium leading-[1.8] px-4'>
                It looks like you don&apos;t have any discount available right
                now. You can apply a voucher code to redeem the discount
              </p>
            </div>

            {/* Footer */}
            <div className='px-5 pb-5 pt-2 border-t border-gray-100'>
              <button
                className='w-full bg-[#1dad52] hover:bg-[#189645] text-white font-bold py-3 rounded-xl transition-colors text-[12px] tracking-wide'
                onClick={() => setActiveModal(null)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───── DELIVERY MESSAGE MODAL ───── */}
      {activeModal === 'message' && (
        <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4'>
          <div className='bg-white w-full max-w-[420px] rounded-[18px] shadow-2xl overflow-hidden'>
            {/* Header */}
            <div className='flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100'>
              <h2 className='text-[14px] font-bold tracking-wide'>
                Delivery Message
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                className='text-gray-400 hover:text-black transition-colors'
              >
                <svg
                  className='w-[18px] h-[18px]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className='px-5 py-4'>
              <p className='text-[10px] text-gray-400 font-medium mb-3 leading-[1.6]'>
                Leave a note for the courier or seller (e.g. gate code, delivery time preference, fragile items)
              </p>

              <div className='relative border border-gray-200 rounded-xl px-4 pt-2 pb-2 focus-within:border-[#1dad52] transition-colors'>
                <label className='block text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-1'>
                  Message (Optional)
                </label>
                <textarea
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  placeholder='e.g. Please leave at the door...'
                  rows={4}
                  maxLength={150}
                  className='w-full text-[12px] font-medium outline-none text-gray-800 resize-none placeholder:text-gray-300'
                  autoFocus
                />
                <p className='text-right text-[9px] text-gray-400 font-medium mt-1'>
                  {draftMessage.length} / 150
                </p>
              </div>

              {/* Quick suggestions */}
              <div className='mt-4'>
                <p className='text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-2'>
                  Quick suggestions
                </p>
                <div className='flex flex-wrap gap-2'>
                  {[
                    'Leave at the door',
                    'Handle with care',
                    'Call before delivery',
                    'Do not bend',
                    'Deliver in the morning',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      type='button'
                      onClick={() => setDraftMessage(suggestion)}
                      className='text-[10px] font-medium border border-gray-200 rounded-lg px-3 py-[6px] hover:border-[#1dad52] hover:bg-green-50/50 hover:text-[#1dad52] transition-colors'
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className='px-5 pb-5 pt-3 border-t border-gray-100 flex gap-2'>
              <button
                onClick={() => {
                  setDraftMessage('');
                  setDeliveryMessage('');
                  setActiveModal(null);
                }}
                className='w-[30%] border border-gray-200 text-gray-500 font-bold py-3 rounded-xl transition-colors text-[12px] tracking-wide hover:bg-gray-50'
              >
                Clear
              </button>
              <button
                onClick={() => {
                  setDeliveryMessage(draftMessage);
                  setActiveModal(null);
                }}
                className='w-[70%] bg-[#1dad52] hover:bg-[#189645] text-white font-bold py-3 rounded-xl transition-colors text-[12px] tracking-wide'
              >
                Save Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}

      <header className='border-b border-gray-200 py-4 px-6 md:px-10 flex items-center bg-white sticky top-0 z-30'>
        <Link
          href='/cart'
          className='hover:opacity-70 transition-opacity p-2 -ml-2'
        >
          <svg
            className='w-5 h-5'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2.5}
              d='M10 19l-7-7m0 0l7-7m-7 7h18'
            />
          </svg>
        </Link>
      </header>

      <main className='max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-20'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16'>
          {/* ── Left Column ── */}
          <div className='lg:col-span-7 flex flex-col gap-10'>
            {/* Address Details */}
            <section>
              <h2 className='text-[14px] font-bold tracking-widest uppercase mb-[6px]'>
                Address Details
              </h2>
              <p className='text-[11px] text-gray-800 font-medium mb-4'>
                Do you have a account?{' '}
                <Link
                  href='/account'
                  className='text-[#1a9b55] hover:underline'
                >
                  Login
                </Link>
              </p>

              {selectedAddress ? (
                <div className='border border-gray-200 rounded-sm p-[18px] mb-4'>
                  <div className='flex justify-between items-start mb-1'>
                    <h3 className='font-bold text-[13px] tracking-wide'>
                      {selectedAddress.name}
                    </h3>
                    <button
                      onClick={() => setActiveModal('address')}
                      className='text-[11px] text-gray-400 font-medium underline underline-offset-4 hover:text-black tracking-wide uppercase'
                    >
                      Change
                    </button>
                  </div>
                  <p className='text-[12px] text-gray-400 font-medium mb-[14px]'>
                    +{selectedAddress.phone}
                  </p>
                  <p className='text-[12px] text-gray-500 leading-[1.6] max-w-[90%] font-medium'>
                    {selectedAddress.address}
                  </p>
                </div>
              ) : (
                <button
                  onClick={() => setActiveModal('address')}
                  className='w-full border border-dashed border-gray-300 rounded-lg p-5 flex flex-col items-center justify-center gap-2 hover:border-[#1dad52] hover:bg-green-50/30 transition-all mb-4 min-h-[110px] group'
                >
                  <div className='w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#1dad52] group-hover:text-white transition-colors text-gray-500'>
                    <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M12 4v16m8-8H4' />
                    </svg>
                  </div>
                  <span className='text-[12px] font-bold text-gray-500 group-hover:text-[#1dad52] transition-colors'>
                    Add your address
                  </span>
                </button>
              )}

              <label className='flex items-center justify-between cursor-pointer group mt-6'>
                <span className='text-[12px] font-bold tracking-wide'>
                  Make as a dropship order
                </span>
                <div
                  className={`w-[18px] h-[18px] border-[1.5px] rounded-sm transition-colors flex items-center justify-center ${
                    isDropship
                      ? 'border-[#1dad52] bg-[#1dad52]'
                      : 'border-gray-400 group-hover:border-black'
                  }`}
                >
                  {isDropship && (
                    <svg
                      className='w-3 h-3 text-white'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={3}
                        d='M5 13l4 4L19 7'
                      />
                    </svg>
                  )}
                </div>
                {/* Hidden input to handle the actual toggle */}
                <input
                  type='checkbox'
                  className='hidden'
                  checked={isDropship}
                  onChange={(e) => setIsDropship(e.target.checked)}
                />
              </label>

              {/* Dropship Inputs */}
              {isDropship && (
                <div className='mt-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200'>
                  <div className='border border-gray-200 rounded-xl px-4 pt-2.5 pb-2 focus-within:border-[#1dad52] transition-colors'>
                    <label className='block text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-1'>
                      Dropshipper Name
                    </label>
                    <input
                      type='text'
                      value={dropshipperName}
                      onChange={(e) => setDropshipperName(e.target.value)}
                      placeholder='e.g. Club Affection Store'
                      className='w-full text-[13px] font-medium outline-none text-gray-800 placeholder:text-gray-300'
                    />
                  </div>
                  <div className='border border-gray-200 rounded-xl px-4 pt-2.5 pb-2 focus-within:border-[#1dad52] transition-colors'>
                    <label className='block text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-1'>
                      Dropshipper Phone
                    </label>
                    <input
                      type='tel'
                      value={dropshipperPhone}
                      onChange={(e) => setDropshipperPhone(e.target.value)}
                      placeholder='+62...'
                      className='w-full text-[13px] font-medium outline-none text-gray-800 placeholder:text-gray-300'
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Shipment Method — opens modal on click */}
            <section>
              <h2 className='text-[14px] font-bold tracking-widest uppercase mb-4'>
                Shipment Method
              </h2>
              <button
                onClick={() => setActiveModal('shipment')}
                className='w-full border border-gray-100 rounded-md p-4 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-colors shadow-sm'
              >
                <div className='flex items-center gap-[14px]'>
                  <span
                    className={`font-black italic tracking-tighter text-[16px] leading-none ${confirmedShipment.label === 'JNE' ? 'text-[#003180]' : 'text-orange-500'}`}
                  >
                    {confirmedShipment.label}
                  </span>
                  <span className='text-[11px] text-gray-500 font-medium tracking-wide'>
                    {confirmedShipment.days}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-[11px] font-bold tracking-wide'>
                    Rp {confirmedShipment.price.toLocaleString('id-ID')}
                  </span>
                  <svg
                    className='w-[14px] h-[14px] text-gray-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </div>
              </button>
            </section>

            {/* Payment Method — opens modal on click */}
            <section>
              <h2 className='text-[14px] font-bold tracking-widest uppercase mb-4'>
                Payment Method
              </h2>
              <button
                onClick={() => setActiveModal('payment')}
                className='w-full border border-gray-100 rounded-md p-4 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-colors shadow-sm'
              >
                <div className='flex items-center gap-[14px]'>
                  <span className='font-black tracking-tighter text-[15px] leading-none'>
                    {selectedPayment === 'ovo' ? (
                      <span className='text-purple-600'>OVO</span>
                    ) : (
                      confirmedPayment
                    )}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-[11px] text-gray-500 font-bold uppercase tracking-wider'>
                    {confirmedPayment}
                  </span>
                  <svg
                    className='w-[14px] h-[14px] text-gray-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </div>
              </button>
            </section>
          </div>

          {/* ── Right Column ── */}
          <div className='lg:col-span-5'>
            <div className='sticky top-[100px] bg-white pt-2'>
              {/* Product List */}
              <div className='flex flex-col gap-6 mb-4'>
                {items.slice(0, 2).map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className='flex items-start justify-between'
                  >
                    <div className='flex gap-4'>
                      <div className='w-[30px] h-[40px] bg-[#f5f5f5] rounded-sm relative shrink-0 overflow-hidden'>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className='object-cover'
                        />
                      </div>
                      <div className='flex flex-col'>
                        <h4 className='text-[10px] font-bold uppercase tracking-widest leading-none mb-[6px]'>
                          {item.name}
                        </h4>
                        <p className='text-[10px] text-gray-500 mb-[6px] font-medium leading-none'>
                          {item.variant}
                        </p>
                        <p className='text-[10px] text-gray-500 font-medium tracking-wide leading-none'>
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className='shrink-0'>
                      <p className='text-[11px] font-bold tracking-wide pt-1'>
                        Rp{' '}
                        {(item.price * item.quantity).toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {items.length > 2 && (
                <div className='flex justify-center mb-5 mt-2'>
                  <button className='text-[11px] font-bold text-[#1a9b55] flex items-center gap-1 hover:text-[#158045]'>
                    See More
                    <svg
                      className='w-[14px] h-[14px] mt-px'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2.5}
                        d='M19 9l-7 7-7-7'
                      />
                    </svg>
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className='flex flex-col gap-2 mb-8 mt-6'>
                <button
                  onClick={() => {
                    setDraftMessage(deliveryMessage);
                    setActiveModal('message');
                  }}
                  className='w-full border border-gray-100 shadow-sm rounded-md p-4 flex items-center justify-between hover:bg-gray-50 transition-colors'
                >
                  <div className='flex flex-col items-start gap-[2px]'>
                    <span className='text-[11px] text-gray-500 font-medium'>
                      Leave a message for delivery (Optional)
                    </span>
                    {deliveryMessage && (
                      <span className='text-[11px] text-gray-800 font-semibold truncate max-w-[220px]'>
                        &ldquo;{deliveryMessage}&rdquo;
                      </span>
                    )}
                  </div>
                  <svg
                    className='w-[14px] h-[14px] text-black shrink-0'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2.5}
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </button>

                {/* Voucher button → opens voucher modal */}
                <button
                  onClick={() => setActiveModal('voucher')}
                  className='w-full border border-gray-100 shadow-sm rounded-md p-4 flex items-center justify-between hover:bg-gray-50 transition-colors'
                >
                  <div className='flex items-center gap-3 text-gray-400'>
                    <svg
                      className='w-[15px] h-[15px] -mt-px'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'
                      />
                    </svg>
                    <span className='text-[11px] font-medium text-gray-500'>
                      Vouchers
                    </span>
                  </div>
                  <svg
                    className='w-[14px] h-[14px] text-black'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2.5}
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </button>
              </div>

              {/* Cost Summary */}
              <div className='border-t border-gray-100 pt-7 mb-7 flex flex-col gap-[14px]'>
                <div className='flex justify-between items-center'>
                  <span className='text-[11px] font-bold text-black tracking-wide'>
                    Subtotal{' '}
                    <span className='ml-[2px]'>· {totalItemCount} items</span>
                  </span>
                  <span className='text-[11px] font-bold'>
                    Rp {subtotal.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-[11px] font-bold text-black tracking-wide'>
                    Shipping <span className='ml-[2px]'>· 6.0kg</span>
                  </span>
                  <span className='text-[11px] font-bold'>
                    Rp {shipping.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-[11px] font-medium text-gray-400'>
                    Shipment Insurance Fee
                  </span>
                  <span className='text-[11px] font-medium text-gray-400'>
                    Rp {insurance.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className='border-t border-gray-200 pt-6 mb-6 flex justify-between items-center'>
                <span className='text-[12px] font-bold tracking-wide'>
                  Total Payment
                </span>
                <span className='text-[15px] font-bold tracking-wide'>
                  Rp {total.toLocaleString('id-ID')}
                </span>
              </div>

              <div className='flex justify-center mb-5 text-gray-400 gap-1 items-center'>
                <svg
                  className='w-[10px] h-[10px]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                  />
                </svg>
                <span className='text-[9px] uppercase font-bold tracking-widest text-[#a1a1aa]'>
                  Secure Payment | Your payment is encrypted.
                </span>
              </div>

              <button className='w-full bg-[#1dad52] hover:bg-[#189645] text-white font-bold tracking-wide py-[14px] rounded-[6px] transition-colors mb-2 text-[12px]'>
                Order Now
              </button>

              <p className='text-center text-[9px] text-gray-400 font-medium tracking-wide'>
                By placing your order, you agree to our{' '}
                <Link
                  href='#'
                  className='font-bold text-[#1dad52] hover:underline'
                >
                  Terms & Conditions
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
