"use client";

import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="w-[1440px] h-[2767px] relative bg-white overflow-hidden">
      <Link href="/" className="left-[518px] top-[39px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Home</Link>
      <div className="left-[633px] top-[39px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">New Arrivals</div>
      <Link href="/gallery" className="left-[802px] top-[39px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Gallery</Link>
      <Link href="/about" className="left-[911px] top-[39px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">About</Link>
      <Link href="/contact" className="left-[1005px] top-[39px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Contact</Link>
      <div className="w-72 h-20 left-[1146px] top-[6px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/booking"><div className="left-[1175px] top-[35px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Book Fitting</div></Link>
      <Image className="w-[1566px] h-[587px] left-[-47px] top-[81px] absolute object-cover" src="/images/Rectangle 35.png" alt="" width={1566} height={587} />
      <div className="left-[419px] top-[281px] absolute justify-start text-rose-50 text-8xl font-bold font-['Inter']">CONTACT US</div>
      <div className="w-[1534px] h-[888px] left-[-15px] top-[917px] absolute bg-red-50" />
      <div className="left-[607px] top-[395px] absolute text-center justify-start text-rose-50 text-4xl font-bold font-['Inter']">Home/Contact</div>
      <div className="left-[58px] top-[838px] absolute text-center justify-start text-black text-4xl font-bold font-['Inter']">Need Assistance? Contact us </div>
      <input placeholder="Your Name" className="w-[690px] h-28 left-[16px] top-[890px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 outline-none" />
      <input placeholder="Your Phone Number" className="w-[690px] h-28 left-[16px] top-[1037px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 outline-none" />
      <input placeholder="Location" className="w-[690px] h-28 left-[16px] top-[1184px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 outline-none" />
      <textarea placeholder="Message Here" className="w-[1406px] h-80 left-[16px] top-[1331px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 py-6 outline-none resize-none" />
      <input placeholder="Last Name" className="w-[690px] h-28 left-[732px] top-[890px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 outline-none" />
      <input placeholder="Email Address" className="w-[690px] h-28 left-[732px] top-[1037px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] text-black/20 text-3xl font-medium font-['Inter'] px-6 outline-none" />
      <div className="w-56 h-16 left-[23px] top-[1693px] absolute bg-red-950 rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-44 h-12 left-[60px] top-[1702px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Submit</div>
      <Image className="w-[1486px] h-[540px] left-[-15px] top-[1832px] absolute object-cover" src="/images/96363b303edcb14f1007c35032ddafae 2.png" alt="" width={1486} height={540} />
      <div className="left-[32px] top-[732px] absolute justify-start text-black text-4xl font-bold font-['Inter']">New Arrivals</div>
      <div className="w-[1128px] h-24 left-[167px] top-[604px] absolute bg-red-950 rounded-[35px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="left-[238px] top-[656px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">On Orders over 15</div>
      <div className="left-[492px] top-[656px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">30-day return policy</div>
      <div className="left-[754px] top-[656px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">100% secure checkout</div>
      <div className="left-[1041px] top-[656px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">unlimited amount of order</div>
      <div className="left-[227px] top-[627px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Free Shipping</div>
      <div className="left-[481px] top-[627px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Easy Returns</div>
      <div className="left-[743px] top-[627px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Secure Payment</div>
      <div className="left-[1030px] top-[627px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Unlimited order</div>
      <div className="w-[1505px] h-96 left-[-10px] top-[2342px] absolute bg-red-950 shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[1306.50px] h-0 left-[80px] top-[2759px] absolute outline outline-1 outline-offset-[-0.50px] outline-rose-50" />
      <div className="left-[47px] top-[2627px] absolute justify-start text-white text-2xl font-medium font-['Inter']">Subscribe to our newsletter</div>
      <div className="w-80 left-[47px] top-[2656px] absolute justify-start text-white text-xs font-medium font-['Inter']">join our email newsletter to receive the latest product updates and receive 10% off your first order</div>
      <div className="w-80 h-8 left-[46px] top-[2705px] absolute opacity-95 bg-red-50 rounded-xl" />
      <div className="left-[53px] top-[2713px] absolute justify-start text-black/30 text-xs font-medium font-['Inter']">Email address</div>
      <div className="w-20 h-6 left-[264px] top-[2709px] absolute bg-red-950 rounded-xl" />
      <div className="left-[287px] top-[2713px] absolute justify-start text-white text-xs font-medium font-['Inter']">Submit</div>
      <div className="left-[536px] top-[2389px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">CONTACT </div>
      <div className="left-[797px] top-[2387px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">PAGES</div>
      <div className="left-[1000px] top-[2389px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">HELP &amp; SUPPORT</div>
      <div className="left-[1270px] top-[2389px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">FOLLOW US</div>
      <div className="left-[798px] top-[2413px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-9">Search<br />About Us<br />Contact Us<br />Blog<br />All Collection</div>
      <div className="left-[1000px] top-[2420px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Contact Us<br />cart products<br />FAQ&apos;S<br />All Collection</div>
      <div className="left-[1270px] top-[2420px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Instagram<br />Behance<br />Pinterest<br />Tiktok</div>
      <div className="left-[536px] top-[2431px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">+234 123456789<br />example@gmail.com</div>
      <div className="left-[39px] top-[2415px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[928px] top-[2653px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[39px] top-[2461px] absolute opacity-70 justify-start text-white text-2xl font-semibold font-['Inter'] leading-8">2025 G-STITCHES all right reserved</div>
    </div>
  );
}