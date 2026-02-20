'use client';

import React from 'react';
import Image from 'next/image';
import ProductCard from '../ProductCard';

const PRODUCTS = [
  {
    id: 1,
    name: 'Club Affection - HCT Tanktop | White',
    price: 'Rp 200,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsLYrYiU0exfV6yyU_KYsSPgtklYQfaPu6F90-LqJcpdf0d5Pof0U95mkeUwzayDXHCdWTKY8otjfOEdQwwNXHcmfuMrlYSuSSlsJKwJLIzYdQJw0LpZ6-mtUGQIPS21ojHkZIpdATYnSJcGrjEG-cArhp0YZiBHQwmw02pWvmtt1SB7BBCkYfpXZPHDzSxHAyzICullXn-EtuLhePw_n1WFOLHMsmoujWwGvMg88HHRCh_IaZPpoZzuGvCQPC2b9-5mcbbMv8nuaS',
    badge: 'Free',
    badgeColor: 'bg-blue-600',
  },
  {
    id: 2,
    name: 'Club Affection - HCT Tanktop | Black',
    price: 'Rp 200,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgneEW0YfK0fmuTFJNdwz0h6auUfSk9x7s8xwhnW-ZUkyK0bc5mNOZfF8dk65kV63WLlIvwV4ZNNmE4keohN3Q0Is3ciO7JaJGwNCzcsrlhvIqK3mdKfrcrW7kyhctR52R3z_8QjT9Y7fw-C-xelguJ1OJJHyyyom3og4XpV5aA6ujKkzscAucLnDMBzaksidlXBaP68awkmDav6ntFACRT6hXu1-IM-wkBlOEhZVspokWXUS2tKrzWbe2wDuXGakpnUyFcvX2hBw4',
    badge: 'Free',
    badgeColor: 'bg-blue-600',
    blend: true,
  },
  {
    id: 3,
    name: 'Club Affection - Void Short Pants',
    price: 'Rp 450,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDaUNO-LiM41bpKoTgy7mMKjnXSKAYQUgU6O9ni0MIRhxk2QFXD0nyUpJUy6Qe4zcSb6lw7u991A7rK3yWivdd-zN7HHD4kfAY0zDogN4z3B_aZB34QfDeGCdyL85QXpfQ-5C9-rhvPBj1GW85p2XHzlvw_BnxBjw_TooA9ao2YPe6NtUfuRq7WUrmnX6hlSvgkAjeR3RzFurb0Xu5YeHvCFI2FDYdbKXLGMpuz6FGs_1xAeu1yPnNqtMMWAongLlfUWhVNyrLapfRs',
    badge: 'Free',
    badgeColor: 'bg-blue-600',
    blend: true,
  },
  {
    id: 4,
    name: 'Club Affection - Scar Tee Wash',
    price: 'Rp 295,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAW5HSL-wmLAG2v5ilysFbJKKIapIhTqyV_Td_fVa3nu3ROSt5SMs5AV3vuMztm00CQwiDfMDUcc6iTI0_0ZfTu_Sn9CHYOCuGcmkHt-z_fYMwf-U3jWRVSGCm_BWFgGsSbLTOMuA9fBw3NQS3dOAQu-ydaKROBRU4c7F-6NelXBXWlchsG7vGzC5B1KrQc3odulywq0JPaw8WC2-x_DbPyPaGkvztoAr07awba_nffQBqZCR-fuqKv4mrQFjT59yOqLVaBFh0XtowJ',
    badge: 'Free',
    badgeColor: 'bg-blue-600',
    blend: true,
  },
  {
    id: 5,
    name: 'Club Affection - Veil Ziphood Fitted',
    price: 'Rp 645,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWQ-n5OhMjIZ_CBPnB-eqRds9fvZaF5O_lnqLicW6IoshWQPm94nsJBhbImgRASjrY2j0pVsdWwY3l9db6mO9l_ibRSIn6ISsn302z0TgBYiYRkzKew_knOH4KnjWLlSV8jnRcDHvyN9z9X8qy3uf6e7KnxsI-oDamwn18_CJb8pHDNYLEXBfavD4lGRWJhFZjh2gtKdejOlcsF-UL3RZ9xOITuIRmALBmYm_OBmCmvRi5n-TdM-wMPyl_HtI_bTg8269bpvskoks-',
    badge: 'Low Stock',
    badgeColor: 'bg-gray-500',
    blend: true,
  },
  {
    id: 6,
    name: 'Club Affection - Vorge Camo Boots',
    price: 'Rp 1,499,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAlDB2-ZvyWTA8MySRRRnD7peK47K7LUMPGYBPA2FdFKLzdnWQjcGk22lhmhbT4C2o2tJSoH0oCZ8utufQN_j7xR9_a1De0SoubPS1pyK0bWl5aQ16w77_Zqoqq3FsoOlera1q49O8UpK7yhGvj6J0xsVkDSjWivVVMQhA-FXNO9BIY7ZjnwSnGLcN6LlhaON3k0EuVMZCbhzM227HYpR_ifB8yCl5300i962fiZ6SVHySWY2CI-Rao0MQU1OkDUKIAtDcimUAyCqkw',
    badge: 'Free',
    badgeColor: 'bg-blue-600',
    blend: true,
  },
  {
    id: 7,
    name: 'Club Affection - Rueger Splash Jacket',
    price: 'Rp 950,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6IOQeYSe-5SvqXZzkT7_j1r-Q3kwYTBCInGkMDSbytJJERjx37kwcJ1mnVITYgkeKijqsZp1imVp_dR55t-TJ8nL2vqAzA-If6CGJF-n-ix6hGHQf2HMNfWCgRrkKhbvGFX37UNTH4vonobiLwcPr70s_Tst89Mx-l3z24D_OLhNGIwo6vnBT1e2aAFcxjyCjuAZ92m-tH6o6q_beUFjQ8bK2VnrxIfNRCxp8q0F30tJ_1kjqGvw7sRUwSOmKIBuD7rVxN23rABSm',
    badge: 'Sold Out',
    badgeColor: 'bg-black',
    blend: true,
  },
  {
    id: 8,
    name: 'Club Affection - Siren Tee',
    price: 'Rp 300,000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCwV3Hd7S45xhUUjgq_o0iAqeHP5vPXDmtjF6uSlmEtcqwvk87GRwIA8iq6rxT9wtUqRxJawzQIJfusbbQWUiBjUL6xEqMgSvtiZeRMkidyt-vntAjzbM98cxb8CPEkZVtRlxN0_XhIu_HM4gAoM3EcPxL4NKXvuNlBHl0cmp_S9XdEepalQ8A6Y6jweXhLy_6l5Nq3vANVTUmS95Vs_5PpUYgl-VZgR_jHC3xNEVa7YfYZ_rD7BWwiwLn2o2qpOIznprkryctGqFur',
    badge: 'Sold Out',
    badgeColor: 'bg-black',
    blend: true,
  },
];

export default function HomeProductGrid() {
  return (
    <div className='px-2 py-8 lg:px-4 max-w-[1800px] mx-auto'>
      {/* Sort By */}
      <div className='flex justify-end mb-8'>
        <div className='relative group'>
          <button className='flex items-center gap-2 text-sm font-medium border border-gray-200 dark:border-gray-700 px-4 py-2 bg-white dark:bg-card-dark rounded-sm'>
            sort by : Featured
            <span className='material-symbols-outlined text-sm'>
              expand_more
            </span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 gap-y-12'>
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} variant='home' />
        ))}
      </div>
    </div>
  );
}
