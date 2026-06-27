"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-[1440px] h-[3887px] relative bg-white overflow-hidden">
      <Link href="/"><div className="left-[512px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Home</div></Link>
      <Link href="/new-arrivals"><div className="left-[627px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">New Arrivals</div></Link>
      <Link href="/gallery"><div className="left-[796px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Gallery</div></Link>
      <Link href="/about"><div className="left-[905px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">About</div></Link>
      <Link href="/contact"><div className="left-[999px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Contact</div></Link>
      <div className="w-72 h-20 left-[1140px] top-[17px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/booking"><div className="left-[1175px] top-[35px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Book Fitting</div></Link>
      <div className="left-[15px] top-[885px] absolute justify-start text-black text-4xl font-bold font-['Inter']">New Arrivals</div>
      <div className="left-[32px] top-[2743px] absolute justify-start text-black text-4xl font-bold font-['Inter']">Explore  Collections</div>
      <Image className="w-[1566px] h-[587px] left-[-53px] top-[100px] absolute shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 2.png" width={1566} height={587} alt="Hero banner" />
      <div className="w-[1128px] h-24 left-[138px] top-[637px] absolute bg-red-950 rounded-[35px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[13px] top-[982px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[13px] top-[1437px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[13px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[13px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[13px] top-[2378px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[486px] top-[982px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[486px] top-[1437px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[486px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[486px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[486px] top-[2378px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[950px] top-[982px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[950px] top-[1437px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[950px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[950px] top-[1911px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="size-96 left-[950px] top-[2378px] absolute bg-red-950 rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />

      {/* Row 1 product images */}
      <Image className="w-96 h-72 left-[13px] top-[968px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 81.png" width={384} height={288} alt="Men maroon senator outfit" />
      <Image className="w-96 h-72 left-[486px] top-[968px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 124.png" width={384} height={288} alt="Navy blue agbada on hanger" />
      <Image className="w-96 h-72 left-[950px] top-[968px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 112.png" width={384} height={288} alt="Brown Ankara sculptural gown" />

      {/* Row 2 product images */}
      <Image className="w-96 h-72 left-[13px] top-[1423px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 100.png" width={384} height={288} alt="Red lace gown" />
      <Image className="w-96 h-72 left-[486px] top-[1423px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 88.png" width={384} height={288} alt="Black Ankara sculptural dress" />
      <Image className="w-96 h-72 left-[950px] top-[1423px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 77.png" width={384} height={288} alt="Black off-shoulder gown" />

      {/* Row 3 product images */}
      <Image className="w-96 h-72 left-[13px] top-[1897px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 123.png" width={384} height={288} alt="Pink senator outfit" />
      <Image className="w-96 h-72 left-[486px] top-[1897px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 111.png" width={384} height={288} alt="Red Ankara wide-leg jumpsuit" />
      <Image className="w-96 h-72 left-[950px] top-[1897px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 99.png" width={384} height={288} alt="Red lace gown" />

      {/* Row 4 product images */}
      <Image className="w-96 h-72 left-[13px] top-[2364px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 87.png" width={384} height={288} alt="Teal gold Ankara sculptural dress" />
      <Image className="w-96 h-72 left-[486px] top-[2364px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 31.png" width={384} height={288} alt="Red lace gown" />
      <Image className="w-96 h-72 left-[950px] top-[2364px] absolute rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 28.png" width={384} height={288} alt="Dark brown senator outfit" />

      {/* Collections row */}
      <Image className="w-64 h-60 left-[20px] top-[3156px] absolute rounded-3xl shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 26.png" width={256} height={240} alt="Dark sculptural gown silhouette" />
      <Image className="w-64 h-60 left-[301px] top-[3156px] absolute rounded-3xl shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 27.png" width={256} height={240} alt="Teal gold mermaid gown" />
      <Image className="w-64 h-60 left-[582px] top-[3156px] absolute rounded-3xl shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 25.png" width={269} height={240} alt="Dark maroon senator walking" />
      <Image className="w-64 h-60 left-[870px] top-[3156px] absolute rounded-3xl shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 24.png" width={256} height={240} alt="Dark sculptural gown 2" />
      <Image className="w-64 h-60 left-[1151px] top-[3156px] absolute rounded-3xl shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)] object-cover" src="/images/Rectangle 125.png" width={256} height={240} alt="Brown wide-leg pants" />

      <div className="w-[530px] h-32 left-[86px] top-[206px] absolute justify-start text-rose-50 text-6xl font-normal font-['Manuale']">Gallery</div>
      <div className="w-[1072px] h-64 left-[68px] top-[287px] absolute justify-start text-white text-9xl font-bold font-['Inter'] leading-[120px]">Discover Your Style</div>
      <div className="left-[605px] top-[2791px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Clients Review</div>
      <div className="left-[605px] top-[2791px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Clients Review</div>
      <div className="w-96 left-[37px] top-[2787px] absolute justify-start text-black text-2xl font-normal font-['Anek_Kannada']">Handpicked style for every vibe</div>
      <div className="w-72 h-16 left-[78px] top-[555px] absolute bg-rose-50 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-72 h-16 left-[78px] top-[551px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/gallery"><div className="w-80 h-7 left-[94px] top-[565px] absolute justify-start text-rose-50 text-3xl font-bold font-['Inter']">Start Shopping</div></Link>
      <div className="left-[42px] top-[3287px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Date Night</div>
      <div className="left-[311px] top-[3287px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Weekend  Vibes</div>
      <div className="left-[606px] top-[3287px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Weddings</div>
      <div className="left-[885px] top-[3287px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Everyday wears</div>
      <div className="left-[1175px] top-[3287px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Outings</div>
      <div className="left-[664px] top-[2762px] absolute justify-start text-white text-2xl font-bold font-['Inter']">Testimonials</div>
      <div className="left-[664px] top-[2762px] absolute justify-start text-white text-2xl font-bold font-['Inter']">Testimonials</div>
      <div className="w-32 h-0 left-[518px] top-[2777px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />
      <div className="w-32 h-0 left-[518px] top-[2777px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />
      <div className="w-32 h-0 left-[852px] top-[2777px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />
      <div className="w-32 h-0 left-[852px] top-[2777px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />
      <div className="w-56 h-16 left-[240px] top-[793px] absolute bg-red-950 rounded-[31px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-56 h-16 left-[485px] top-[793px] absolute bg-rose-50 rounded-[31px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-56 h-16 left-[725px] top-[793px] absolute bg-red-950 rounded-[31px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-56 h-16 left-[965px] top-[793px] absolute bg-red-950 rounded-[31px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="left-[305px] top-[810px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Suits</div>
      <div className="left-[575px] top-[810px] absolute justify-start text-red-950 text-2xl font-bold font-['Inter']">All</div>
      <div className="left-[795px] top-[810px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Women</div>
      <div className="left-[1062px] top-[810px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Men</div>
      <div className="w-36 h-12 left-[26px] top-[1352px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[26px] top-[1807px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[26px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[26px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[26px] top-[2748px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[499px] top-[1352px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[499px] top-[1807px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[499px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[499px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[499px] top-[2748px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[963px] top-[1352px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[963px] top-[1807px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[963px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[963px] top-[2281px] absolute bg-rose-50 rounded-lg" />
      <div className="w-36 h-12 left-[963px] top-[2748px] absolute bg-rose-50 rounded-lg" />
      <div className="w-52 h-28 left-[35px] top-[1319px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[35px] top-[1774px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[35px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[35px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[35px] top-[2715px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[508px] top-[1319px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[508px] top-[1774px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[508px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[508px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[508px] top-[2715px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[972px] top-[1319px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[972px] top-[1774px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[972px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[972px] top-[2248px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-52 h-28 left-[972px] top-[2715px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">$30,000</div>
      <div className="w-16 h-9 left-[382px] top-[1361px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[382px] top-[1816px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[382px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[382px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[382px] top-[2757px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[855px] top-[1361px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[855px] top-[1816px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[855px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[855px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[855px] top-[2757px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[1319px] top-[1361px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[1319px] top-[1816px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[1319px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[1319px] top-[2290px] absolute bg-rose-50 rounded-xl" />
      <div className="w-16 h-9 left-[1319px] top-[2757px] absolute bg-rose-50 rounded-xl" />
      <div className="w-96 h-28 left-[26px] top-[1230px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[26px] top-[1685px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[26px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[26px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[26px] top-[2626px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[499px] top-[1230px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[499px] top-[1685px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[499px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[499px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[499px] top-[2626px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[963px] top-[1230px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[963px] top-[1685px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[963px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[963px] top-[2159px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-28 left-[963px] top-[2626px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">Dark colour figure  gown</div>
      <div className="w-96 h-16 left-[9px] top-[1259px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[9px] top-[1714px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[9px] top-[2188px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[9px] top-[2188px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[9px] top-[2655px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[482px] top-[1259px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[482px] top-[1714px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[482px] top-[2188px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[482px] top-[2655px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[946px] top-[1259px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[946px] top-[1714px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[946px] top-[2188px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[946px] top-[2188px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-96 h-16 left-[946px] top-[2655px] absolute text-center justify-start text-white text-xl font-light font-['Inter'] leading-[120px]">Silk and linen blend with stripes that</div>
      <div className="w-[1440px] h-56 left-0 top-[2835px] absolute bg-red-950" />
      <div className="left-[446px] top-[2905px] absolute justify-start text-yellow-200 text-9xl font-bold font-['Inter'] leading-[120px]">40% OFF</div>
      <div className="left-[605px] top-[2825px] absolute justify-start text-white text-3xl font-bold font-['Inter'] leading-[120px]">End of Season</div>
      <div className="left-[42px] top-[3072px] absolute justify-start text-black text-4xl font-bold font-['Inter']">Explore  Collections</div>
      <div className="w-96 left-[47px] top-[3116px] absolute justify-start text-black text-2xl font-normal font-['Anek_Kannada']">Handpicked style for every vibe</div>
      <div className="w-[1505px] h-96 left-[-14px] top-[3446px] absolute bg-red-950 shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[1306.50px] h-0 left-[76px] top-[3863px] absolute outline outline-1 outline-offset-[-0.50px] outline-rose-50" />
      <div className="left-[43px] top-[3731px] absolute justify-start text-white text-2xl font-medium font-['Inter']">Subscribe to our newsletter</div>
      <div className="w-80 left-[43px] top-[3760px] absolute justify-start text-white text-xs font-medium font-['Inter']">join our email newsletter to receive the latest product updates and receive 10% off your first order</div>
      <div className="w-80 h-8 left-[42px] top-[3809px] absolute opacity-95 bg-red-50 rounded-xl" />
      <div className="left-[49px] top-[3817px] absolute justify-start text-black/30 text-xs font-medium font-['Inter']">Email address</div>
      <div className="w-20 h-6 left-[260px] top-[3813px] absolute bg-red-950 rounded-xl" />
      <div className="left-[283px] top-[3817px] absolute justify-start text-white text-xs font-medium font-['Inter']">Submit</div>
      <div className="left-[532px] top-[3493px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">CONTACT </div>
      <div className="left-[793px] top-[3491px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">PAGES</div>
      <div className="left-[996px] top-[3493px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">HELP &amp; SUPPORT</div>
      <div className="left-[1266px] top-[3493px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">FOLLOW US</div>
      <div className="left-[794px] top-[3517px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-9">Search<br/>About Us<br/>Contact Us<br/>Blog<br/>All Collection</div>
      <div className="left-[996px] top-[3524px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Contact Us<br/>cart products<br/>FAQ&apos;S<br/>All Collection</div>
      <div className="left-[1266px] top-[3524px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Instagram<br/>Behance<br/>Pinterest<br/>Tiktok</div>
      <div className="left-[532px] top-[3535px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">+234 123456789<br/>example@gmail.com</div>
      <div className="left-[35px] top-[3519px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[924px] top-[3757px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[35px] top-[3565px] absolute opacity-70 justify-start text-white text-2xl font-semibold font-['Inter'] leading-8">2025 G-STITCHES all right reserved</div>
      <div className="w-[944px] h-11 left-[230px] top-[671px] absolute bg-rose-50 rounded-3xl" />
      <div className="w-1.5 h-0 left-[317.89px] top-[698px] absolute origin-top-left rotate-[38.03deg] outline outline-2 outline-offset-[-1px] outline-black/25"></div>
      <div className="w-3 h-2.5 left-[308px] top-[690px] absolute bg-black/25 rounded-full" />
      <div className="left-[254px] top-[686px] absolute justify-start text-red-950/30 text-base font-bold font-['Inter']">Search</div>

      {/* Additional images from second batch used in extra slots */}
      {/* Rectangle 113 and Rectangle 101 and Rectangle 89 available for future slots */}
    </div>
  );
}