'use client';

import React from 'react';
import Image from 'next/image';
import ProductCard from './ProductCard';

const PRODUCTS = [
  {
    id: 1,
    name: 'HECATE - HCT TANKTOP | BLACK',
    price: 'Rp 200,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1QbkJf4jyeD2nxd4vwtZMpWr8yEf5IyFD6ODl-Kf4akqhYJrBQ7dvFNSJlphcqe49yhR-WJCA0FGf24cGMubQYtwKZVdSBDvYMukDvQ6HxWsnm6BrZpZdfpf47Mb_XIEAuzKXcdBN1sQ9fETqiLzjz2pX-0lsxK_QQ_BcRfg0Yd1bpJmEetuwhad8eWDiunB9vcarF3bi8yrKz7ruY2M5QqNGxSrSr4fAQUgQcVfRc98hNtaHKSsmy7DeDRvX52PNC_Lf78XV8vmq',
    badge: 'FREE SHIPPING',
    badgeColor: 'bg-blue-600',
  },
  {
    id: 2,
    name: 'HECATE - HCT TANKTOP | WHITE',
    price: 'Rp 200,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDQFEm-f3p9-Kr29sa7xq7032c7QWeiqQ6GBoCGJ3r0coBx9s_6_9YxnbeMZICFIlkHVQBbIno26R6dYE-Wlc60NwHlfhR537XkWj23gV1sHOnZkM0xu-G472EEjf608HUzELsu4iLgHKoz6WGO0AuExRiDdN0qLKR1ERSJwNVv_zl_prLZN4jtggfE0nGBcumkFFE0Gr7qj_bUPIWVRhmODdyustgmytwFAFl4WpH3xxjbI_A6c6p6PKmqN_lxxoNt3r7FGZUTCdf',
    badge: 'FREE SHIPPING',
    badgeColor: 'bg-blue-600',
    blend: true,
  },
  {
    id: 3,
    name: 'HECATE - CHARMS TEE',
    price: 'Rp 295,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0AGATxWbBLFt4ax8Bcx60Xpwo1Kn1uKWKRUrQOVw-McUdzPq7nRHgaibtkkIsiKLoybKhjsmR5ZXm83pNTWSQ9iIDYF6F4Ei1IEBnX45DR0c9BjeD084nUyElonQvVDZcz4Oc3GZxGTpGbSohAOPzZLp9x0ip6GA7RNGAgUO45HWOPc9PANhZnCjWDli9jHV-kGhRUu5PUeW7rByEcQBaul5LFUNNVUnVjf73R-3R9mIcI0POmHIrvci06SQqNCa9rBlRHLqcd6zN',
    badge: 'FREE SHIPPING',
    badgeColor: 'bg-blue-600',
    action: 'Buy',
  },
  {
    id: 4,
    name: 'HECATE - VOID SHORT PANTS',
    price: 'Rp 450,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjqZdDUXt-Rc7kB9iysy-GMRzKw0THRsti8iFobuiMBuh6v2N9koU5iWqEGBBADJhVWEFxZKZIy4Pz40aLX4uimFakght7zBivFmsoqD-PgKW9D95V9hUFUqY8z6NcuO4jxuAWyryAqbGwwu4KewcdVAi8fQ3c2Y-drfSvHkp0AEfaYa9qqX-5t8jgrJzREbmUZ4TusP9_nwBTe9HGip_kcEUD1Ql5U8lkGUN_BIYxREztoTLrbYw42DmwFM_cNnnwVJWORYWhqj93',
    badge: 'FREE SHIPPING',
    badgeColor: 'bg-blue-600',
  },
  {
    id: 5,
    name: 'HECATE - VEIL ZIPHOOD FITTED',
    price: 'Rp 645,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRSEW93XzPK-qvj6MHQgU492LXt_EH8G1h9qgCvVwog1CDaZhA68KkpfuzAElK1cmKlRijtRvJ3pfExHpuV5MMv96Hr-YOS3yxXSZ2pp2OMCB58apUxKyCOA6EB7UVEM_CED8qX8Z1mnuFgK47vJYYJmWYqrSaOOJ5be1JYAAa7WL0CKwAjFITjMIW1Uh4F9ZlrAltSXg-3jzkmDBeuNmgsSB7kxuNdNqJqxQ_yCiskU45rzU_1Bcl8TnO2iaUTZGQxn5MG3cSRnxT',
    badge: 'Low Stock',
    badgeColor: 'bg-gray-500',
    secondaryBadge: 'FREE SHIPPING',
    secondaryBadgeColor: 'bg-blue-600',
  },
  {
    id: 6,
    name: 'HECATE - VORGE CAMO BOOTS',
    price: 'Rp 1,499,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV2yryIC-HfJn9LiEm7r-BndS_nu3-dvOdhYep7unDUcIEZ6sIA4b-SEGPm1ikX258Q64YMPyo6vYa2xnKh_Bc_tyHrUQdaeYpykBWEouoe7XtodwTwZmRA8HTvbfPtsAJj2eVDgeT3S0FNm1fTP5-JyOac8ro-Juy64UIR9G8YPIP1Tt_rVNciVtPLxVCt5XIVPIuRBpa5zvFAE8aLK-huoossuPDqM0UXDOgOcpyY9mywct3_5ygiE8zj_Aag5kBhvVQL_Ejeo7c',
    badge: 'FREE SHIPPING',
    badgeColor: 'bg-blue-600',
  },
  {
    id: 7,
    name: 'HECATE - SIREN TEE',
    price: 'Rp 300,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ9qqQRm2YDzzp5KxEEMVX9PATKOmRpdm6Er3I2ZPw-woWKrwPJ9b16iweXzMEuanxIwi49BkU628HcX14WDKmLo94-QutFKFjm11WmOM-vkyElDdLoZqn0bauqUbaxOTCcoQCCp7JM9aoawAdrpdxo9Ct9B1-BuYtMnZg7lONr1bRdXXkd6MFjNsfGycgiNc5bxIoMYWwx6vhrzlmb_w38f5E9BQVo8p_Pl-jo73NT4D5_CXPu5ZLZ1ovzgR4Mx2CJQAJH8nePCZH',
    badge: 'Sold Out',
    badgeColor: 'bg-black',
    opacity: true,
  },
];

export default function ProductGrid() {
  return (
    <div className='flex-1'>
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-xl font-medium'>All Products</h1>
        <div className='relative'>
          <select className='appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm py-2 pl-4 pr-10 rounded cursor-pointer focus:outline-none focus:border-primary'>
            <option>sort : Lowest Price</option>
            <option>sort : Highest Price</option>
            <option>sort : Newest</option>
          </select>
          <span className='absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400'>
            <span className='material-icons-outlined text-sm'>expand_more</span>
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} variant='catalog' />
        ))}
      </div>
    </div>
  );
}
